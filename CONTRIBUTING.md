<!-- SPDX-License-Identifier: AGPL-3.0-or-later
     Copyright (C) 2026 Pedro Sordo Martínez -->
# Contributing

Keep the project dependency-free. Scientific changes should cite an IUCr, peer-reviewed or otherwise primary/authoritative source, explain model assumptions, and include automated tests.

Run both suites before submitting a patch:

```bash
node --test tests/*.test.js
python3 -m unittest -v test_lattice.py
```

Use the valid 14 Bravais combinations listed in `lattice-core.js`; do not combine centring options arbitrarily. Distinguish a Bravais point lattice from a crystal structure with a multi-atom basis.
