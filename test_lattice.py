# SPDX-License-Identifier: AGPL-3.0-or-later
# Copyright (C) 2026 Pedro Sordo Martínez
"""Standard-library tests for the Python crystallography reference engine."""
import math
import unittest

from lattice_core import (BRAVAIS, DEFAULTS, calculate_metrics, calculate_hcp_metrics, centering_positions,
                          cell_volume, generate_coordinates, lattice_vectors, miller_plane)


class BravaisLatticeTests(unittest.TestCase):
    def test_exactly_fourteen_bravais_types(self):
        self.assertEqual(len(BRAVAIS), 14)
        self.assertEqual(set(BRAVAIS), set(DEFAULTS))

    def test_lattice_point_multiplicities(self):
        expected = {"cP": 1, "cI": 2, "cF": 4, "oC": 2, "hR": 3}
        for code, count in expected.items():
            with self.subTest(code=code):
                self.assertEqual(len(centering_positions(code)), count)

    def test_cubic_fea_reference_values(self):
        expected = {"cP": math.pi/6, "cI": math.sqrt(3)*math.pi/8,
                    "cF": math.pi/(3*math.sqrt(2))}
        for code, apf in expected.items():
            with self.subTest(code=code):
                self.assertAlmostEqual(calculate_metrics(code)["apf"], apf, places=7)

    def test_ideal_hcp_basis_has_close_packing(self):
        metrics = calculate_hcp_metrics()
        self.assertAlmostEqual(metrics["apf"], math.pi/(3*math.sqrt(2)), places=6)
        self.assertEqual(metrics["coordination"], 12)
        self.assertEqual(metrics["points"], 2)

    def test_cubic_coordination_numbers(self):
        expected = {"cP": 6, "cI": 8, "cF": 12}
        for code, coordination in expected.items():
            with self.subTest(code=code):
                self.assertEqual(calculate_metrics(code)["coordination"], coordination)

    def test_orthogonal_systems_have_right_angles(self):
        for code in ("cP", "tP", "oP"):
            with self.subTest(code=code):
                vectors = lattice_vectors(**DEFAULTS[code])
                self.assertAlmostEqual(sum(x*y for x,y in zip(vectors[0],vectors[1])), 0, places=10)
                self.assertAlmostEqual(sum(x*y for x,y in zip(vectors[0],vectors[2])), 0, places=10)
                self.assertAlmostEqual(sum(x*y for x,y in zip(vectors[1],vectors[2])), 0, places=10)

    def test_coordinate_generation_for_centered_cell_and_hcp_basis(self):
        self.assertEqual(len(generate_coordinates("cF", repeats=(2,1,1))), 8)
        self.assertEqual(len(generate_coordinates("hP", motif="hcp")), 2)
        self.assertAlmostEqual(generate_coordinates("cP")[0]["cartesian"][0], 0.0)

    def test_unit_cell_volume_for_cubic_cell(self):
        self.assertAlmostEqual(cell_volume(2,2,2,90,90,90), 8.0, places=10)

    def test_triclinic_volume_is_positive(self):
        self.assertGreater(cell_volume(**DEFAULTS["aP"]), 0)

    def test_miller_plane_through_cell_has_polygon(self):
        for indices in ((1,1,1),(1,1,0),(-1,1,1),(0,0,1)):
            with self.subTest(indices=indices):
                result = miller_plane(*indices)
                self.assertGreaterEqual(len(result["vertices"]), 3)
                h,k,l = indices
                for x,y,z in result["vertices"]:
                    self.assertAlmostEqual(h*x+k*y+l*z, result["constant"], places=7)

    def test_invalid_miller_indices_are_rejected(self):
        with self.assertRaises(ValueError):
            miller_plane(0,0,0)

    def test_degenerate_cell_is_rejected(self):
        with self.assertRaises(ValueError):
            lattice_vectors(1,1,1,90,90,180)


if __name__ == "__main__":
    unittest.main()
