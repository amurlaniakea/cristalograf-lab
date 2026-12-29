# SPDX-License-Identifier: AGPL-3.0-or-later
# Copyright (C) 2026 Pedro Sordo Martínez
"""Small, dependency-free crystallographic geometry reference engine.

This module models Bravais lattice points in conventional cells. It does not
model a chemical basis, thermal motion, electronic structure or relaxation.
"""
from __future__ import annotations

from itertools import product
from math import cos, sin, sqrt, pi

BRAVAIS = {
    "aP": ("triclinic", "P"),
    "mP": ("monoclinic", "P"), "mC": ("monoclinic", "C"),
    "oP": ("orthorhombic", "P"), "oC": ("orthorhombic", "C"),
    "oI": ("orthorhombic", "I"), "oF": ("orthorhombic", "F"),
    "tP": ("tetragonal", "P"), "tI": ("tetragonal", "I"),
    "hP": ("hexagonal", "P"), "hR": ("trigonal", "R"),
    "cP": ("cubic", "P"), "cI": ("cubic", "I"), "cF": ("cubic", "F"),
}

DEFAULTS = {
    "aP": dict(a=1, b=1.2, c=1.4, alpha=75, beta=80, gamma=70),
    "mP": dict(a=1, b=1.2, c=1.4, alpha=90, beta=105, gamma=90),
    "mC": dict(a=1, b=1.2, c=1.4, alpha=90, beta=105, gamma=90),
    "oP": dict(a=1, b=1.2, c=1.4, alpha=90, beta=90, gamma=90),
    "oC": dict(a=1, b=1.2, c=1.4, alpha=90, beta=90, gamma=90),
    "oI": dict(a=1, b=1.2, c=1.4, alpha=90, beta=90, gamma=90),
    "oF": dict(a=1, b=1.2, c=1.4, alpha=90, beta=90, gamma=90),
    "tP": dict(a=1, b=1, c=1.4, alpha=90, beta=90, gamma=90),
    "tI": dict(a=1, b=1, c=1.4, alpha=90, beta=90, gamma=90),
    "hP": dict(a=1, b=1, c=1.632993161855452, alpha=90, beta=90, gamma=120),
    "hR": dict(a=1, b=1, c=1.7, alpha=90, beta=90, gamma=120),
    "cP": dict(a=1, b=1, c=1, alpha=90, beta=90, gamma=90),
    "cI": dict(a=1, b=1, c=1, alpha=90, beta=90, gamma=90),
    "cF": dict(a=1, b=1, c=1, alpha=90, beta=90, gamma=90),
}


def centering_positions(code: str) -> list[tuple[float, float, float]]:
    """Return lattice points in the conventional cell, in fractional coords."""
    if code not in BRAVAIS:
        raise ValueError(f"Unknown Bravais type: {code}")
    centering = BRAVAIS[code][1]
    positions = [(0.0, 0.0, 0.0)]
    if centering == "I":
        positions.append((0.5, 0.5, 0.5))
    elif centering == "F":
        positions.extend(((0.5, 0.5, 0.0), (0.5, 0.0, 0.5), (0.0, 0.5, 0.5)))
    elif centering == "C":
        positions.append((0.5, 0.5, 0.0))
    elif centering == "R":
        positions.extend(((2/3, 1/3, 1/3), (1/3, 2/3, 2/3)))
    return positions


def lattice_vectors(a: float, b: float, c: float,
                    alpha: float, beta: float, gamma: float):
    """Build a Cartesian basis from lengths and interaxial angles (degrees)."""
    values = (a, b, c, alpha, beta, gamma)
    if not all(isinstance(v, (int, float)) for v in values):
        raise TypeError("Cell parameters must be numeric")
    if not all(abs(v) < float("inf") for v in values):
        raise ValueError("Cell parameters must be finite")
    if min(a, b, c) <= 0:
        raise ValueError("Cell lengths must be positive")
    rad = pi / 180
    al, be, ga = alpha * rad, beta * rad, gamma * rad
    sg = sin(ga)
    if abs(sg) < 1e-10:
        raise ValueError("gamma makes the cell degenerate")
    va = (a, 0.0, 0.0)
    vb = (b*cos(ga), b*sg, 0.0)
    cx = c*cos(be)
    cy = c*(cos(al)-cos(be)*cos(ga))/sg
    cz2 = c*c-cx*cx-cy*cy
    if cz2 <= 1e-12:
        raise ValueError("Metric parameters do not define a positive-volume cell")
    vc = (cx, cy, sqrt(cz2))
    return va, vb, vc


def _dot(a, b):
    return sum(x*y for x, y in zip(a, b))


def _cross(a, b):
    return (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])


def _norm(v):
    return sqrt(_dot(v, v))


def fractional_to_cartesian(fractional, vectors):
    return tuple(sum(fractional[j]*vectors[j][i] for j in range(3)) for i in range(3))


def cell_volume(a, b, c, alpha, beta, gamma):
    va, vb, vc = lattice_vectors(a, b, c, alpha, beta, gamma)
    return abs(_dot(va, _cross(vb, vc)))


def neighbour_shell(code, parameters=None):
    """Return nearest-neighbour distance and multiplicity for the point lattice."""
    p = {**DEFAULTS[code], **(parameters or {})}
    vectors = lattice_vectors(**p)
    positions = centering_positions(code)
    distances = []
    for i, j, k in product(range(-2, 3), repeat=3):
        for q in positions:
            f = (i+q[0], j+q[1], k+q[2])
            if sum(abs(x) for x in f) < 1e-10:
                continue
            distances.append(_norm(fractional_to_cartesian(f, vectors)))
    nearest = min(distances)
    tolerance = max(1e-8, nearest*1e-6)
    coordination = sum(abs(d-nearest) <= tolerance for d in distances)
    return nearest, coordination


def generate_coordinates(code, parameters=None, repeats=(1, 1, 1), motif=None):
    """Generate fractional and Cartesian lattice/atom coordinates.

    ``motif="hcp"`` adds the second HCP basis site and is valid only for hP.
    The result is a list of dictionaries with ``fractional`` and ``cartesian``.
    """
    if code not in BRAVAIS:
        raise ValueError(f"Unknown Bravais type: {code}")
    if len(repeats) != 3 or any(not isinstance(n, int) or n < 1 or n > 3 for n in repeats):
        raise ValueError("repeats must contain three integers from 1 to 3")
    sites = list(centering_positions(code))
    if motif is not None:
        if motif != "hcp" or code != "hP":
            raise ValueError("The hcp motif is available only on the hP Bravais lattice")
        sites.append((2/3, 1/3, 0.5))
    p = {**DEFAULTS[code], **(parameters or {})}
    vectors = lattice_vectors(**p)
    result = []
    for i, j, k in product(*(range(n) for n in repeats)):
        for site in sites:
            fractional = (i+site[0], j+site[1], k+site[2])
            result.append({"fractional": fractional,
                           "cartesian": fractional_to_cartesian(fractional, vectors)})
    return result


def calculate_metrics(code, parameters=None):
    """Return conventional-cell metrics and hard-sphere APF for this point lattice."""
    if code not in BRAVAIS:
        raise ValueError(f"Unknown Bravais type: {code}")
    p = {**DEFAULTS[code], **(parameters or {})}
    volume = cell_volume(**p)
    points = len(centering_positions(code))
    nearest, coordination = neighbour_shell(code, p)
    radius = nearest/2
    apf = points*(4*pi*radius**3/3)/volume
    return {"volume": volume, "points": points, "coordination": coordination,
            "nearest": nearest, "radius": radius, "apf": apf}


def calculate_hcp_metrics(parameters=None):
    """Return metrics for ideal HCP: an hP lattice with a two-site basis.

    This is a crystal structure, not an additional Bravais lattice. The
    conventional hexagonal primitive cell contains two basis atoms.
    """
    p = {**DEFAULTS["hP"], **(parameters or {})}
    vectors = lattice_vectors(**p)
    basis = ((0.0, 0.0, 0.0), (2/3, 1/3, 0.5))
    distances = []
    for i, j, k in product(range(-2, 3), repeat=3):
        for q in basis:
            f = (i+q[0], j+q[1], k+q[2])
            if sum(abs(x) for x in f) < 1e-10:
                continue
            distances.append(_norm(fractional_to_cartesian(f, vectors)))
    nearest = min(distances)
    coordination = sum(abs(d-nearest) <= max(1e-8, nearest*1e-6) for d in distances)
    volume = cell_volume(**p)
    points = 2
    radius = nearest/2
    apf = points*(4*pi*radius**3/3)/volume
    return {"volume": volume, "points": points, "coordination": coordination,
            "nearest": nearest, "radius": radius, "apf": apf}


def miller_plane(h: int, k: int, l: int):
    """Return C and the plane/cube intersection polygon for hx+ky+lz=C.

    The chosen C passes through the cube centre. Coordinates are fractional.
    """
    if not all(isinstance(v, int) for v in (h, k, l)):
        raise TypeError("Miller indices must be integers")
    if (h, k, l) == (0, 0, 0):
        raise ValueError("(000) does not define a plane")
    low = sum(min(0, x) for x in (h, k, l))
    high = sum(max(0, x) for x in (h, k, l))
    constant = (low+high)/2
    corners = ((0,0,0),(1,0,0),(0,1,0),(0,0,1),(1,1,0),(1,0,1),(0,1,1),(1,1,1))
    edges = ((0,1),(0,2),(0,3),(1,4),(1,5),(2,4),(2,6),(3,5),(3,6),(4,7),(5,7),(6,7))
    def evaluate(p): return h*p[0]+k*p[1]+l*p[2]-constant
    found = []
    for ia, ib in edges:
        pa, pb = corners[ia], corners[ib]
        fa, fb = evaluate(pa), evaluate(pb)
        if abs(fa) < 1e-10:
            found.append(pa)
        if fa*fb < 0:
            t = fa/(fa-fb)
            found.append(tuple(pa[i]+t*(pb[i]-pa[i]) for i in range(3)))
    unique = []
    for point in found:
        if not any(_norm(tuple(point[i]-other[i] for i in range(3))) < 1e-7 for other in unique):
            unique.append(point)
    return {"constant": constant, "vertices": tuple(unique)}
