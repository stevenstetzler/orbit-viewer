# Surface textures

These images are third-party content and are not covered by the repository's
license (see the root `README.md`); each one's source, credit and terms are in
[CREDITS.md](CREDITS.md).

Equirectangular images (longitude 0 at the image centre) draped on the
body spheres in the `/<body>/` and `/<body>/trajectory/` views -- see
`SURFACE_TEXTURES` in `examples/shared/surfaceTextures.js`. Orientation comes from the
IAU pole/prime-meridian constants in `kernels/pck00011.tpc`
(`examples/shared/bodyOrientation.js`). All images are east-positive, longitude 0 at the centre column.

| File | Source |
| --- | --- |
| `earth.jpg` | NASA Earth Observatory, Blue Marble Next Generation, September 2004 (5400x2700): https://assets.science.nasa.gov/content/dam/science/esd/eo/images/bmng/bmng-base/september/world.200409.3x5400x2700.jpg |
| `moon.jpg` | NASA Scientific Visualization Studio #4720, LROC color mosaic (2048x1024): https://svs.gsfc.nasa.gov/vis/a000000/a004700/a004720/lroc_color_2k.jpg |
| `jupiter.jpg` | Björn Jónsson, [A Voyager 2 map of Jupiter](https://bjj.mmedia.is/data/jupiter_vgr2_ov/index.html) (June 30, 1979; 5760x2880): https://bjj.mmedia.is/data/jupiter_vgr2_ov/jupiter_vgr2_ov_19790630.jpg |
| `saturn.jpg` | Björn Jónsson, [A map of Saturn](https://bjj.mmedia.is/data/saturn/) (Cassini south, Voyager 2 north; 2880x1440): https://bjj.mmedia.is/data/saturn/saturn.jpg |
| `uranus.jpg` | **Placeholder, not a map**: a solid #0087d5 swatch, the plain-blue Uranus texture listed on JPL's [Solar System Simulator texture-map page](https://space.jpl.nasa.gov/tmaps/uranus.html) (data source "fictional") |
| `neptune.jpg` | Björn Jónsson, [A map of Neptune](https://bjj.mmedia.is/data/neptune/) (Voyager 2, August 1989; 1800x900): https://bjj.mmedia.is/data/neptune/neptune.jpg |

NASA imagery is generally not copyrighted; see
https://www.nasa.gov/nasa-brand-center/images-and-media/ for usage guidelines.

## USGS Astropedia global maps

Everything except `earth.jpg`, `moon.jpg`, `jupiter.jpg`, `saturn.jpg`, `neptune.jpg` and `uranus.jpg` comes from the USGS Astrogeology
Science Center's Astropedia catalog (https://astrogeology.usgs.gov/search).
Each map was a full-resolution GeoTIFF (up to ~800 MB), downsampled to at most
4096x2048 and re-encoded as a progressive JPEG (quality 82-86, none over 2.5 MB)
so a body's page stays a few MB. Where a source file's central meridian was
not 0 (or its extent did not start at -180), the image was rolled so east
longitude 0 is the centre column. License and citation details for every image are in
[CREDITS.md](CREDITS.md), and each `/<body>/` page has a **Credits** link (bottom-left of
the sidebar) that opens the credits for the images drawn on that page; that popup reads
`examples/shared/textureCredits.js`, which must be kept in step with `CREDITS.md`.

| File | Source product | Source resolution | Credit |
| --- | --- | --- | --- |
| `mercury.jpg` | [Mercury MESSENGER MDIS Basemap MD3 Color Global Mosaic 665m](https://astrogeology.usgs.gov/search/map/mercury_messenger_mdis_basemap_md3_color_global_mosaic_665m) | 665.24 m/px, 23040x11520 | Applied Coherent Technology Corporation |
| `venus.jpg` | [Venus Magellan Global C3-MDIR Synthetic Color Mosaic 4641m](https://astrogeology.usgs.gov/search/map/venus_magellan_global_c3_mdir_synthetic_color_mosaic_4641m) | 4641 m/px, 8192x4096 | USGS Astrogeology Science Center |
| `mars.jpg` | [Mars Viking Global Color Mosaic 925m](https://astrogeology.usgs.gov/search/map/mars_viking_global_color_mosaic_925m) | 925.40 m/px, 23059x11530 | USGS Astrogeology Science Center |
| `ceres.jpg` | [Ceres Dawn FC Global Mosaic 400m](https://astrogeology.usgs.gov/search/map/ceres_dawn_fc_global_mosaic_400m) | 400 m/px, 7383x3691 | NASA/JPL-Caltech/UCLA/MPS/DLR/IDA |
| `io.jpg` | [Io Galileo SSI / Voyager Color Merged Global Mosaic 1km](https://astrogeology.usgs.gov/search/map/io_galileo_ssi_voyager_color_merged_global_mosaic_1km) | 1000 m/px, 11445x5723 | USGS Astrogeology Science Center |
| `europa.jpg` | [Europa Voyager - Galileo SSI Global Mosaic 500m](https://astrogeology.usgs.gov/search/map/europa_voyager_galileo_ssi_global_mosaic_500m) | 500 m/px, 19631x9816 | Tammy Becker |
| `ganymede.jpg` | [Ganymede Voyager - Galileo SSI Color Global Mosaic 1.4km](https://astrogeology.usgs.gov/search/map/ganymede_voyager_galileo_ssi_color_global_mosaic_1_4km) | 1435.7 m/px, 11520x5760 | USGS Astrogeology Science Center |
| `callisto.jpg` | [Callisto Galileo/Voyager Global Mosaic 1km](https://astrogeology.usgs.gov/search/map/callisto_galileo_voyager_global_mosaic_1km) | 1000.0 m/px, 15138x7569 | see product page |
| `enceladus.jpg` | [Enceladus Cassini Global Mosaic 110m](https://astrogeology.usgs.gov/search/map/enceladus_cassini_global_mosaic_110m) | 109.95 m/px, 14401x7201 | see product page |
| `tethys.jpg` | [Tethys Cassini Global Mosaic 293m](https://astrogeology.usgs.gov/search/map/tethys_cassini_global_mosaic_293m) | 292.50 m/px, 11520x5760 | Roatsch |
| `dione.jpg` | [Dione Cassini - Voyager Global Mosaic 154m](https://astrogeology.usgs.gov/search/map/dione_cassini_voyager_global_mosaic_154m) | 153.53 m/px, 23040x11520 | see product page |
| `rhea.jpg` | [Rhea Cassini - Voyager Global Mosaic 417m](https://astrogeology.usgs.gov/search/map/rhea_cassini_voyager_global_mosaic_417m) | 416.75 m/px, 11520x5760 | T. Roatsch |
| `titan.jpg` | [Titan Cassini ISS Global Mosaic 4005m](https://astrogeology.usgs.gov/search/map/titan_cassini_iss_global_mosaic_4005m) | 4004.7 m/px, 4040x2020 | Cassini ISS Team |
| `iapetus.jpg` | [Iapetus Cassini - Voyager Global Mosaic 803m](https://astrogeology.usgs.gov/search/map/iapetus_cassini_voyager_global_mosaic_803m) | 802.85 m/px, 5760x2880 | see product page |
| `triton.jpg` | [Triton Voyager 2 Global Color Mosaic 600m](https://astrogeology.usgs.gov/search/map/triton_voyager_2_global_color_mosaic_600m) | 600 m/px, 14138x7069 | Lunar and Planetary Institute |
| `pluto.jpg` | [Pluto New Horizons LORRI - MVIC Global Mosaic 300m](https://astrogeology.usgs.gov/search/map/pluto_new_horizons_lorri_mvic_global_mosaic_300m) | 300 m/px, 24888x12444 | New Horizons Team |
| `charon.jpg` | [Charon New Horizons LORRI MVIC Global Mosaic 300m](https://astrogeology.usgs.gov/search/map/charon_new_horizons_lorri_mvic_global_mosaic_300m) | 300 m/px, 12693x6347 | New Horizons Team |

Orientation was checked by overlaying known surface features (east longitude,
planetocentric latitude) on each converted image: Caloris and Hun Kal
(Mercury), Maxwell Montes (Venus), Syrtis Major and Hellas (Mars), Occator,
Ahuna Mons and Kerwan (Ceres), Pele and Loki (Io), Pwyll (Europa), Valhalla
(Callisto), Odysseus (Tethys), Iapetus's dark leading hemisphere, Xanadu
(Titan) and Sputnik Planitia (Pluto) all land where expected. Ganymede,
Enceladus, Dione, Rhea, Triton and Charon were not checked against specific
features; they rely on their GeoTIFF georeferencing, as do the rest.

Not included: Vesta (the Dawn map uses the post-2012 prime meridian, which does
not match `pck00011.tpc`'s older IAU Vesta orientation), and Mimas, Eros,
Bennu and Ryugu (no suitable georeferenced global map in Astropedia).

## Jupiter, Saturn and Neptune

None of these planets has a USGS global map in Astropedia, so they come from other
sources (full credits in [CREDITS.md](CREDITS.md)):

- `jupiter.jpg`: Björn Jónsson's Voyager 2 map (June 30, 1979), a full global map.
  His page gives longitudes in System III with 0 at the left/right edges and 180 at
  the centre; the image was rolled so 0 is at the centre (assuming the usual
  east-to-the-right layout, which the page does not state). Latitudes were
  resampled from planetographic to planetocentric (rows shift up to ~60 px at full
  size), and the image was downsampled to 4096x2048. Small gaps near the poles are
  smooth dummy data, per the author. The map shows Jupiter as it looked in 1979.
  An earlier version of this texture used NASA's Cassini PIA02864, which covered only
  60S to 60N and gave no longitude system, so it was replaced.
- `saturn.jpg`: longitude 0 was the left edge of the source and was moved to the
  centre. The author's latitudes are planetographic, so rows were resampled to
  planetocentric latitude for the viewer's spherical bodies (Saturn is about 10%
  flattened, so rows shift by up to ~47 px). Saturn's rings are not drawn.
- `neptune.jpg`: same treatment as Saturn (longitude 0 moved from the left edge to
  the centre, planetographic latitudes resampled to planetocentric, rows shift up
  to ~5 px). **The north polar region above roughly 50N is fictional**: Voyager 2
  saw only the southern hemisphere, and the author filled the north by cloning
  southern regions. The map shows Neptune as it looked in 1989 (for example the
  Great Dark Spot, which has since disappeared).
- `uranus.jpg`: there is no real global map of Uranus to use. Uranus is almost
  featureless in Voyager 2's images, and JPL's own texture list gives its Uranus
  texture as data source "fictional", a plain solid color. This file is a 64x32
  image we generated in that color (the JPEG encodes it as #0088d6, one level off
  #0087d5); no JPL file is redistributed. An ESO Supernova "Uranus surface map" was
  considered and not used because its origin could not be verified (see #13).

