# Credits and license information

Licensing and citation details for the images in this folder: Earth and Moon (NASA), Jupiter, Saturn and Neptune (maps by Björn Jónsson), a Uranus placeholder, then the 17 USGS products.

The app shows the same information: each `/<body>/` and `/<body>/trajectory/` page
has a **Credits** link at the bottom-left of the sidebar that opens a popup with the
sources and credits for the images drawn on that page. That popup is generated from
`examples/shared/textureCredits.js`; if you add or change a texture, update that file
and this one together. Open questions are tracked in issue #13 and summarized in
"Still open" at the end of this file.

## What the USGS Astropedia pages and API provide

Astropedia has no machine-readable license field (no SPDX identifier or license
URL). Each product page does carry a few free-text fields, copied below:

- **Access Constraints**: 'public domain' on 11, 'none' on 6 of the 17 USGS products.
- **Use Constraints**: 'please cite authors' on 11, 'none' on 6.
- Authors, originators and publisher, the source data archive, and a list of
  references written into the abstract/process description.

"Public domain" is stated explicitly on the products marked so, and "Please cite
authors" asks for attribution. Astropedia does not define "None" in these fields
(its "About" page, https://astrogeology.usgs.gov/search/about, says nothing about
constraints), so we read "None" as "no restriction stated", not as a license grant.
Nothing on these pages adds restrictions beyond what is quoted. The USGS STAC API
(`stac.astrogeology.usgs.gov`) has no collection covering these global maps, so it
offers nothing further. These are the pages' own words, not legal advice; check a
product page before redistributing anything.

## General reuse terms

Checked on 2026-12-12.

- **NASA.** NASA's Images and Media Usage Guidelines
  (https://www.nasa.gov/nasa-brand-center/images-and-media/) say: "NASA content -
  images, audio, video, and media files used in the rendition of 3-dimensional
  models, such as texture maps and polygon data in any format - generally are not
  subject to copyright in the United States. You may use this material for
  educational or informational purposes, including photo collections, textbooks,
  public exhibits, computer graphical simulations and Internet Web pages. ...
  NASA content used in a factual manner that does not imply endorsement may be
  used without needing explicit permission. NASA should be acknowledged as the
  source of the material. NASA occasionally uses copyright-protected material of
  third parties with permission on its website. Those images will be marked
  identified as copyright protected with the name of the copyright holder." The
  page also says that for commercial use the material "must not explicitly or
  implicitly convey NASA's endorsement of commercial goods or services".
- **USGS.** Our own fetch of USGS's policy pages was blocked by the site (HTTP 403 to
  an automated request), so a separate web-fetch agent read them for us on
  2026-12-13; the short quotes below are as that agent reported them, and we have not
  checked them against the pages ourselves. The pages are "Copyrights and Credits"
  (https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits)
  and "Acknowledging or Crediting USGS"
  (https://www.usgs.gov/information-policies-and-instructions/acknowledging-or-crediting-usgs).
  - Public domain: "USGS-authored or produced data and information are considered to
    be in the U.S. Public Domain." and "Most U.S. Geological Survey (USGS) information
    resides in the Public Domain and may be used without restriction."
  - Credit is requested, not required ("we ask that proper credit be given"), for
    example "Credit: U.S. Geological Survey" or "(Product or data name) courtesy of the
    U.S. Geological Survey".
  - Some non-USGS photographs, images and graphics on USGS sites are used with the
    copyright holder's permission and are generally marked as copyrighted; "To use
    these copyrighted materials, you must obtain permission from the copyright
    holder".
  - Neither page mentions data from NASA missions or other agencies that USGS hosts.
    For these maps we therefore go by each Astropedia product page's own access and
    use constraints (see each entry) and credit every author and originator it names.
- **Third-party maps** (Jupiter, Saturn, Neptune): see the author's own terms below.
- **No NASA or USGS page we read marks its image as copyright-protected by a third
  party.** Where those sources name other authors (for example Mercury, Ceres,
  Europa, Tethys, Rhea, Pluto and Charon), the credits are given in each entry and in
  the in-app popup. Björn Jónsson's maps are his own work, not NASA/USGS content; his
  terms are quoted in their entries.

## Earth and Moon (NASA)

- `earth.jpg`: NASA Earth Observatory, **Blue Marble: Next Generation**, September
  2004 (5400x2700).
  - Page: https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/
    (the Visible Earth collection page, https://visibleearth.nasa.gov/collection/1484/blue-marble,
    redirects to the same site).
  - File: https://assets.science.nasa.gov/content/dam/science/esd/eo/images/bmng/bmng-base/september/world.200409.3x5400x2700.jpg
  - From the page: "Blue Marble: Next Generation was produced by Reto Stöckli, NASA
    Earth Observatory (NASA Goddard Space Flight Center)"; the September 2004
    image is captioned "NASA image courtesy Reto Stöckli and Robert Simmon". It also
    says: "Anyone using or republishing Blue Marble: Next Generation please credit
    'NASA Earth Observatory.'" Acknowledgments are in the paper it links, *The Blue
    Marble Next Generation - A true color Earth dataset including seasonal dynamics
    from MODIS* (PDF).
  - Used at its downloaded size.
- `moon.jpg`: NASA SVS 4720, *CGI Moon Kit*, LROC WAC color mosaic (2048x1024).
  The SVS page asks: "Please give credit for this item to: NASA's Scientific
  Visualization Studio", with visualizer Ernie Wright (STC) and scientist Noah
  Petro (NASA/GSFC). Data set: LROC WAC Color Mosaic (Natural Color Hapke
  Normalized WAC Mosaic), Lunar Reconnaissance Orbiter Camera.
  - Page: https://svs.gsfc.nasa.gov/4720/
  - File: https://svs.gsfc.nasa.gov/vis/a000000/a004700/a004720/lroc_color_2k.jpg
  - Used at its downloaded size.

## Jupiter (Björn Jónsson)

- `jupiter.jpg`: **Björn Jónsson, "A Voyager 2 map of Jupiter"** (one of three Voyager 2
  maps on his site; this is the 2026 update of his 2002 map, same source data).
  - Page: https://bjj.mmedia.is/data/jupiter_vgr2_ov/index.html
  - File: https://bjj.mmedia.is/data/jupiter_vgr2_ov/jupiter_vgr2_ov_19790630.jpg
    (5760x2880).
  - Source data, per the author: 126 images from Voyager 2's narrow-angle camera
    (63 orange, 63 violet) taken on June 30, 1979 from about 8.7 million km,
    assembled from seven 3x3 mosaics; synthetic green; calibrated images from the
    Ring-Moon Systems Node of NASA's Planetary Data System.
  - Map details, per the author: simple cylindrical, latitudes -90 to 90
    (planetographic), longitudes in System III with 0 at the left/right edges and 180
    at the center; meant to be rendered on an ellipsoid of 71516 km equatorial and
    66871 km polar radius. Small gaps near the poles, especially the south, are filled
    with smooth featureless dummy data.
  - Usage terms: the same as for the Saturn map below
    (https://bjj.mmedia.is/acknow.html).
  - Changes made here: rolled so longitude 0 is at the image center (assuming east
    is to the right, which the page does not state), rows resampled from planetographic
    to planetocentric latitude, downsampled to 4096x2048, saved as a JPEG.
  - Shows Jupiter as it looked in 1979.
  - History: an earlier version of this texture used NASA's Cassini map PIA02864
    ("Still from Planetwide Movie", NASA/JPL/University of Arizona). It was replaced
    because it covered only 60S to 60N (the poles had to be synthesized) and did not
    state its longitude system.

## Saturn (Björn Jónsson)

- `saturn.jpg`: **Björn Jónsson, "A map of Saturn"**.
  - Page: https://bjj.mmedia.is/data/saturn/
  - File: https://bjj.mmedia.is/data/saturn/saturn.jpg (2880x1440; the author made
    the map at 9000x4500).
  - Source data, per the author: 56 Cassini images of Saturn's southern
    hemisphere from September 2004, and for the northern hemisphere the northern
    half of a 2002 map he made from 31 Voyager 2 images; synthetic green channel,
    color adjusted. Data came from NASA's Planetary Data System (IMG and RMS nodes).
  - Map details, per the author: simple cylindrical, latitudes -90 (bottom) to 90
    (top), planetographic, longitude 0 at the left edge; meant to be rendered on an
    ellipsoid of 60268 km equatorial and 54364 km polar radius.
  - Usage terms, quoted from https://bjj.mmedia.is/acknow.html: "The planetary
    maps on these pages are publicly available. You do not need a special
    permission to use them but if you do then please mention their origin in
    your work, e.g. 'created by Björn Jónsson' or something equivalent. Also I
    would like to see renderings/animations created using them if possible, I'm
    interested in space art."
  - Changes made here: longitude 0 rolled to the image centre, rows resampled
    from planetographic to planetocentric latitude, saved as a JPEG.
  - The author describes the map as a work in progress ("an improved version of
    the map will hopefully show up in the future"), with some faint seams.

## Uranus (placeholder)

- `uranus.jpg` is **not a map**. It is a solid blue swatch we generated from the
  color JPL lists for its Uranus texture: "Plain solid blue texture. (It's just a
  solid color, really! It's hex #0087d5, RGB 0,135,213 and HSB 201,100,83.)"
  - Source of the color: JPL Solar System Simulator texture maps,
    https://space.jpl.nasa.gov/tmaps/uranus.html (row "0/Uranus": data source
    "fictional", creator Seal, owner JPL/Caltech, 720x360). We did not download or
    redistribute any file from that page, only used the published color value.
  - There is no NASA global map of Uranus. A candidate from ESO Supernova
    (https://supernova.eso.org/germany/exhibition/images/uranusmap-10x5k-CC/,
    credit "NASA") was not used because its origin could not be verified; details
    are in #13.

## Neptune (Björn Jónsson)

- `neptune.jpg`: **Björn Jónsson, "A map of Neptune"**.
  - Page: https://bjj.mmedia.is/data/neptune/
  - File: https://bjj.mmedia.is/data/neptune/neptune.jpg (1800x900).
  - Source data, per the author: 9 sets of Voyager 2 images taken in August 1989
    from about 10 million km, each set through orange, green and blue filters
    (27 images), calibrated, cleaned, reprojected and mosaicked.
  - **Fictional data**: Voyager 2 saw only Neptune's southern hemisphere, so for
    regions north of roughly 50N the author "added some fictional data" by cloning
    southern regions and modifying them.
  - Map details, per the author: simple cylindrical, latitudes -90 to 90 planetographic,
    longitude 0 at the left edge; meant to be rendered on an ellipsoid of 24764 km
    equatorial and 24343 km polar radius; shows Neptune's 1989 appearance.
  - Usage terms: the same as for the Saturn map above (https://bjj.mmedia.is/acknow.html:
    "publicly available ... please mention their origin in your work, e.g. 'created by
    Björn Jónsson' or something equivalent").
  - Changes made here: longitude 0 rolled to the image centre, rows resampled from
    planetographic to planetocentric latitude, saved as a JPEG.

## USGS Astropedia products

### Mercury (`mercury.jpg`)

- Product: [Mercury MESSENGER MDIS Basemap MD3 Color Global Mosaic 665m](https://astrogeology.usgs.gov/search/map/mercury_messenger_mdis_basemap_md3_color_global_mosaic_665m)
- File downloaded: https://planetarymaps.usgs.gov/mosaic/Mercury_MESSENGER_MDIS_Basemap_MD3Color_Mosaic_Global_665m.tif
- Access constraints: None; use constraints: Please cite authors
- Authors: Applied Coherent Technology Corporation
- Originators: NASA, Johns Hopkins Applied Physics Laboratory, Arizona State University, Carnegie Science
- Publisher: USGS Astrogeology Science Center
- Published: 2016-05-13
- Source data: COLOR MOSAIC
- Source archive: http://messenger.jhuapl.edu/Explore/Images.html#global-mosaics

Suggested references (as listed on the product page):

- MESSENGER Mercury Dual Imaging System (MDIS) Experiment Data Record (EDR) Software Interface Specification (SIS) document, The Johns Hopkins University, APL, V2T, Jun. 28, 2015.
- Hawkins, S.E., III, et al., The Mercury Dual Imaging System on the MESSENGER Spacecraft, Space Sci Rev 131: 247–338, DOI 10.1007/s11214-007-9266-3, 2007.
- Denevi, B.W. et al., Final calibration and multispectral map products from the Mercury Dual Imaging System Wide-Angle Camera on MESSENGER, Lunar Planet. Sci 47, abstract #1264.

### Venus (`venus.jpg`)

- Product: [Venus Magellan Global C3-MDIR Synthetic Color Mosaic 4641m](https://astrogeology.usgs.gov/search/map/venus_magellan_global_c3_mdir_synthetic_color_mosaic_4641m)
- File downloaded: https://planetarymaps.usgs.gov/mosaic/Venus_Magellan_C3-MDIR_Colorized_Global_Mosaic_4641m.tif
- Access constraints: public domain; use constraints: None
- Authors: USGS Astrogeology Science Center
- Originators: PDS Geosciences Node
- Publisher: USGS Astrogeology Science Center
- Source data: Magellan Compressed Mosaicked Image Data Record (C1-, C2-, C3-MIDR)
- Source archive: https://pds-imaging.jpl.nasa.gov/volumes/magellan.html#mgnMIDR, http://pds-imaging.jpl.nasa.gov/portal/magellan_mission.html

Suggested references (as listed on the product page):

- Ford, J. P., Plaut, J. J., Weitz, C. M., Farr, T. G., Senske, D. A., Stofan, E. R., Michaels, G., & Parker, T. J. (1993). Guide to Magellan Image Interpretation. JPL Publication 93-24 pp. 1-18. https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/19940013181.pdf
- Ford, J. P., Blom, R. G., Crisp, J. A., Elachi, C., Farr, T. G., Saunders, R. S., Theilig, E. E., et al. (1989). Spaceborne Radar Observations, a guide for Magellan radar-image analysis. JPL Publication 89-41. https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/19900013510.pdf

### Mars (`mars.jpg`)

- Product: [Mars Viking Global Color Mosaic 925m](https://astrogeology.usgs.gov/search/map/mars_viking_global_color_mosaic_925m)
- File downloaded: https://planetarymaps.usgs.gov/mosaic/Mars_Viking_ClrMosaic_global_925m.tif
- Access constraints: public domain; use constraints: None
- Authors: USGS Astrogeology Science Center
- Originators: Planetary Data System
- Publisher: USGS Astrogeology Science Center
- Source data: Viking Online Data Volumes
- Source archive: https://pds-imaging.jpl.nasa.gov/volumes/viking.html#vkoEDR, https://pds-imaging.jpl.nasa.gov/portal/vikingo_mission.html

Suggested references (as listed on the product page):

- Batson, R. M., & Eliason, E. M. (1991). Digital Maps of Mars. Photogrammetric Engineering & Remote Sensing, 61(12), 1499–1507.https://www.asprs.org/wp-content/uploads/pers/1995journal/dec/1995_dec_1499-1507.pdf
- Eric Eliason, Raymond Batson, Anthony Manley, Mars Mosaicked Digital Image Model (MDIM) and Digital Terrain Model (DTM), "Mission to Mars", USA_NASA_PDS_VO_2001-2007, "VO1/VO2-M-VIS-5-DIM-V1.0", NASA Planetary Data System, 2001. http://pdsimage.wr.usgs.gov/Missions/Viking_Orbiter/vo_2007
- Kirk, R. L., Archinal, B. A., Lee, E. M., Davies, M. E., Colvin, T. R., & Duxbury, T. C. (2001). Global image mosaics of Mars: Assessment of geodetic accuracy. Paper presented at the 32nd Lunar Planetary Science Conference, Lunar Planetary Institute, Houston, TX. https://www.lpi.usra.edu/meetings/lpsc2003/pdf/1485.pdf
- Williams, D. R. (2018). Viking Mission to Mars. https://nssdc.gsfc.nasa.gov/planetary/viking.html
- Wu, S. S. C., & Doyle, F. J. (1990). Topographic mapping. In Greeley, R. & Batson, R. M., (Eds.), Planetary Mapping (pp. 169-207). New York, Cambridge University Press. ISBN 0-521-30774-0
- Wu, S. S. C., & Schafer, F. J. (1984). Mars control network. In Technical papers of the 50th annual meeting of the American Society of Photogrammetry (Vol. 2, pp. 456-463). Washington, DC: American Congress on Surveying and Mapping. ISBN 0937294713

### Ceres (`ceres.jpg`)

- Product: [Ceres Dawn FC Global Mosaic 400m](https://astrogeology.usgs.gov/search/map/ceres_dawn_fc_global_mosaic_400m)
- File downloaded: https://planetarymaps.usgs.gov/mosaic/Ceres_Dawn_FC_DLR_global_20ppd_Oct2015.tif
- Access constraints: None; use constraints: Please cite authors
- Authors: NASA/JPL-Caltech/UCLA/MPS/DLR/IDA
- Originators: USGS Astrogeology Science Center
- Publisher: USGS Astrogeology Science Center
- Published: 2015-10-20
- Source data: Ceres Dawn FC Global Mosaic 400m
- Source archive: https://sbn.psi.edu/pds/resource/dawn/dwncfcmosaics.html

Suggested references (as listed on the product page):

- Polanskey, C., Joy, S., & Raymond, C. (2016). Dawn Ceres Mission: Science Operations Performance. Paper presented at the SpaceOps Conference, Daejeon, Korea. https://arc.aiaa.org/doi/abs/10.2514/6.2016-2442
- Preusker, F., Scholten, F., Matz, K. D., Elgner, S., Jaumann, R., Roatsch, T., Joy, S. P., Polanskey, C. A., Raymond, C. A., & Russell, C. T. (2016). Dawn at Ceres - Shape model and rotational state. Paper presented at the 47th Lunar and Planetary Science Conference, Lunar and Planetary Institute, Houston, TX. http://www.hou.usra.edu/meetings/lpsc2016/pdf/1954.pdf
- Raymond, C. A., Jaumann, R., Nathues, A., Sierks, H., Roatsch, R., Preusker, F., Scholten, F., et al. (2011). The Dawn Topography Investigation. In Russell, C. & Raymond, C. (Eds.), The Dawn Mission to Minor Planets 4 Vesta and 1 Ceres (pp. 487-510). New York, NY: Springer. https://doi.org/10.1007/978-1-4614-4903-4_16
- Roatsch, T., Kersten, E., Matz, K.-D., Preusker, F., Scholten, F., Jaumann, R., Raymond, C. A., & Russell, C. T. (2016). High-resolution Ceres High Altitude Mapping Orbit Atlas derived from Dawn Framing Camera images. Planetary and Space Sciences, 125, 103-107. https://doi.org/10.1016/j.pss.2016.05.011

### Io (`io.jpg`)

- Product: [Io Galileo SSI / Voyager Color Merged Global Mosaic 1km](https://astrogeology.usgs.gov/search/map/io_galileo_ssi_voyager_color_merged_global_mosaic_1km)
- File downloaded: https://planetarymaps.usgs.gov/mosaic/Io_GalileoSSI-Voyager_Global_Mosaic_ClrMerge_1km.tif
- Access constraints: public domain; use constraints: None
- Authors: USGS Astrogeology Science Center
- Originators: Planetary Data System
- Publisher: USGS Astrogeology Science Center
- Source data: Galileo and Voyager PDS Archives
- Source archive: https://pds-imaging.jpl.nasa.gov/volumes/galileo.html#gllSSIREDR, https://pds-imaging.jpl.nasa.gov/volumes/voyager.html#vgrISSEDR-J, http://pds-imaging.jpl.nasa.gov/portal/galileo_mission.html, https://pds-imaging.jpl.nasa.gov/portal/voyager_mission.html

Suggested references (as listed on the product page):

- Belton, M.J.S., Klaasen, K.P., Clary, M.C., Anderson, J.L., Anger, C.D., Carr, M.H., Chapman, C.R., Davies, M.E., Greeley, R., and Anderson, D. 1992. The Galileo Solid-State Imaging experiment. Space Science Reviews 60. doi:10.1007/BF00216864
- Williams, D.A., Keszthelyi, L.P., Crown, D.A., Yff, J.A., Jaeger, W.L., Schenk, P.M., Geissler, P.E., and Becker, T.L. 2011. Volcanism on Io: New insights from global geologic mapping. Icarus 214. doi:10.1016/j.icarus.2011.05.007
- Becker, T.L. and Geissler, P.E. 2005. Galileo Global Color Mosaics of Io. Lunar and Planetary Institute Science Conference Abstracts 36. URL: http://www.lpi.usra.edu/meetings/lpsc2005/pdf/1862.pdf
- P.E. Geissler, A.S. McEwen, L. Keszthelyi, R. Lopes-Gautier, J. Granahan, D.P. Simonelli, 1999, Global color variations on Io, Icarus, 140 (1999), pp. 265–282. URL: http://www.sciencedirect.com/science/article/pii/S0019103511001710
- Veeder, G.J., Davies, A.G., Matson, D.L., and Johnson, T.V. 2009. Io: Heat flow from dark volcanic fields. Icarus 204. doi:10.1016/j.icarus.2009.06.027
- Barth, B., Radebaugh, J., and Christiansen, E.H., 2009, Classification of Io's Paterae: Active vs Inactive. Lunar and Planetary Institute Science Conference 40.

### Europa (`europa.jpg`)

- Product: [Europa Voyager - Galileo SSI Global Mosaic 500m](https://astrogeology.usgs.gov/search/map/europa_voyager_galileo_ssi_global_mosaic_500m)
- File downloaded: https://planetarymaps.usgs.gov/mosaic/Europa_Voyager_GalileoSSI_global_mosaic_500m.tif
- Access constraints: None; use constraints: None
- Authors: Tammy Becker
- Originators: Archinal, B., Colvin, T, Davies, M, Gitlin, A., Kirk, R., Weller, L.
- Publisher: USGS Astrogeology Science Center
- Published: 2010-01-01
- Source data: Galileo SSI and Voyager ISS PDS Archives
- Source archive: https://pds-imaging.jpl.nasa.gov/volumes/galileo.html#gllSSIREDR, https://pds-imaging.jpl.nasa.gov/volumes/voyager.html#vgrISSEDR-J, http://pds-imaging.jpl.nasa.gov/portal/galileo_mission.html, https://pds-imaging.jpl.nasa.gov/portal/voyager_mission.html

Suggested references (as listed on the product page):

- Batson, R. (1984). Voyager 1 and 2 Atlas of Six Saturnian Satellites (NASA-SP-474). Washington, DC: National Aeronautics and Space Administration (NASA). https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/19840027171.pdf
- Belton, M. J. S., Klaasen, K. P., Clary, M. C., Anderson, J. L., Anger, C. D., Carr, M. H., Chapman, C. R., et al. (1992). The Galileo Solid-State Imaging experiment. Space Science Reviews, 60(1-4), 413-455. https://doi.org/10.1007/BF00216864
- Greely, R., & Batson, R. (2007). Planetary Mapping. (ISBN 0-521-30774-0). New York, NY: Cambridge University Press.
- U.S. Geological Survey (2002). Controlled Photomosaic Map of Europa, Je 15M CMN. (U.S. Geological Survey Geologic Investigations Series I–2757). Flagstaff, AZ: US Geological Survey. http://pubs.usgs.gov/imap/i2757

### Ganymede (`ganymede.jpg`)

- Product: [Ganymede Voyager - Galileo SSI Color Global Mosaic 1.4km](https://astrogeology.usgs.gov/search/map/ganymede_voyager_galileo_ssi_color_global_mosaic_1_4km)
- File downloaded: https://planetarymaps.usgs.gov/mosaic/Ganymede_Voyager_GalileoSSI_Global_ClrMosaic_1435m.tif
- Access constraints: Public domain; use constraints: None
- Authors: USGS Astrogeology Science Center
- Publisher: USGS Astrogeology Science Center
- Source archive: https://pds-imaging.jpl.nasa.gov/volumes/galileo.html#gllSSIREDR, https://pds-imaging.jpl.nasa.gov/volumes/voyager.html#vgrISSEDR-J, http://pds-imaging.jpl.nasa.gov/portal/galileo_mission.html, https://pds-imaging.jpl.nasa.gov/portal/voyager_mission.html

Suggested references (as listed on the product page):

- Batson, R. M. (1984). Voyager 1 and 2 Atlas of Six Saturnian Satellites (NASA-SP-474). Washington, DC: National Aeronautics and Space Administration (NASA). https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/19840027171.pdf
- Batson, R. M. (1987). Digital cartography of the planets—New methods, its status, and its future. Photogrammetric Engineering and Remote Sensing, 53(9), 1211–1218.
- Becker, T. L., Archinal, B. A., Colvin, T., Davies, M., Gitlin, A., Kirk, R. L., & Weller, L. (2001). Final digital global maps of Ganymede, Europa, and Callisto. Paper presented at the 32nd Lunar and Planetary Science Conference, Lunar and Planetary Institute, Houston, TX. https://www.lpi.usra.edu/meetings/lpsc2001/pdf/2009.pdf
- Gaddis, L. R., Anderson, J., Becker, K., Becker, T., Cook, D., Edwards, K., Eliason, E., et al. (1997). An overview of the Integrated Software for Imaging Spectrometers (ISIS). Paper presented at the 28th Lunar and Planetary Science Conference, Lunar and Planetary Institute, Houston, TX. https://www.lpi.usra.edu/meetings/lpsc97/pdf/1226.pdf
- Greely, R., & Batson, R. (2007). Planetary Mapping. (ISBN 0-521-30774-0). New York, NY: Cambridge University Press.
- Kirk, R. L., Thompson, K. T., Becker, T. L., & Lee, E. M. (2000). Photometric modeling for planetary cartography. Paper presented at the 31st Lunar and Planetary Science Conference, Lunar and Planetary Institute, Houston, TX. https://www.lpi.usra.edu/meetings/lpsc2000/pdf/2025.pdf
- McEwen, A. S. (1991). Photometric functions for photoclinometry and other applications. Icarus, 92, 298–311. https://doi.org/10.1016/0019-1035(91)90053-V

### Callisto (`callisto.jpg`)

- Product: [Callisto Galileo/Voyager Global Mosaic 1km](https://astrogeology.usgs.gov/search/map/callisto_galileo_voyager_global_mosaic_1km)
- File downloaded: https://planetarymaps.usgs.gov/mosaic/Callisto_Voyager_GalileoSSI_global_mosaic_1km.tif
- Access constraints: public domain; use constraints: None
- Originators: USGS Astrogeology Science Center
- Publisher: USGS Astrogeology Science Center

Suggested references (as listed on the product page):

- (none listed on the product page)

### Enceladus (`enceladus.jpg`)

- Product: [Enceladus Cassini Global Mosaic 110m](https://astrogeology.usgs.gov/search/map/enceladus_cassini_global_mosaic_110m)
- File downloaded: https://planetarymaps.usgs.gov/mosaic/Enceladus_Cassini_mosaic_global_110m.tif
- Access constraints: Public domain; use constraints: Please cite authors
- Originators: Cassini Team, Jet Propulsion Laboratory, Space Science Institute
- Publisher: USGS Astrogeology Science Center
- Published: 2018-10-22
- Source data: Map of Enceladus - February 2010
- Source archive: https://pds-imaging.jpl.nasa.gov/volumes/iss.html, https://pds-imaging.jpl.nasa.gov/portal/cassini_mission.html

Suggested references (as listed on the product page):

- Bland, M. T., Becker, T. L., Edmundson, K. L., Roatsch, T., Archinal, B. A., Takir, D., Patterson, G. W., et al. (2018). A new Enceladus global control network, image mosaic, and updated pointing kernels from Cassini's 13‐year mission. Earth and Space Science, 5(10), 604–621. https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2018EA000399
- Roatsch, T., Kersten, E., Matz, K.-D., Scholten, F., & Porco, C. C. (2016). Cartography of the medium-sized saturnian satellites based on Cassini-ISS images. Paper presented at the Enceladus and the Icy Moons of Saturn Conference, Lunar and Planetary Institute, Boulder, CO. https://www.hou.usra.edu/meetings/enceladus2016/pdf/3032.pdf
- Porco C. C., West, R. A., Squyres, S., McEwan, A., Thomas, P., Murray, C. D., Delgenio, A., et al. (2004). Cassini Imaging Science: Instrument Characteristics and Anticipated Scientific Investigations at Saturn. In: Russell C. T. (Eds.), The Cassini-Huygens Mission. Dordrecht, Netherlands: Springer. https://doi.org/10.1007/1-4020-3874-7_6

### Tethys (`tethys.jpg`)

- Product: [Tethys Cassini Global Mosaic 293m](https://astrogeology.usgs.gov/search/map/tethys_cassini_global_mosaic_293m)
- File downloaded: https://planetarymaps.usgs.gov/mosaic/Tethys_Cassini_mosaic_global_293m.tif
- Access constraints: Public domain; use constraints: Please cite authors
- Authors: Roatsch, T., Kersten, E., Hoffmeister, A., Wahlisch, M.
- Originators: NASA, JPL, Space Science Institute
- Publisher: USGS Astrogeology Science Center
- Source data: Map of Tethys - June 2012
- Source archive: https://pds-imaging.jpl.nasa.gov/volumes/iss.html, https://pds-imaging.jpl.nasa.gov/portal/cassini_mission.html

Suggested references (as listed on the product page):

- National Aeronautics and Space Agency (NASA) (2018). Here's Looking at You, Tethys. https://solarsystem.nasa.gov/resources/17590/heres-looking-at-you-tethys/
- National Aeronautics and Space Agency (NASA) Jet Propulsion Laboratory (JPL) (2010). Photojournal: PIA12560: Map of Tethys - February 2010. https://photojournal.jpl.nasa.gov/catalog/PIA12560

### Dione (`dione.jpg`)

- Product: [Dione Cassini - Voyager Global Mosaic 154m](https://astrogeology.usgs.gov/search/map/dione_cassini_voyager_global_mosaic_154m)
- File downloaded: https://planetarymaps.usgs.gov/mosaic/Dione_Cassini_Voyager_mosaic_global_154m.tif
- Access constraints: Public domain; use constraints: Please cite authors
- Originators: NASA, JPL, Space Science Institute
- Publisher: USGS Astrogeology Science Center
- Source archive: https://pds-imaging.jpl.nasa.gov/volumes/iss.html, https://pds-imaging.jpl.nasa.gov/volumes/voyager.html#vgrISSEDR-J, https://pds-imaging.jpl.nasa.gov/portal/cassini_mission.html, https://pds-imaging.jpl.nasa.gov/portal/voyager_mission.html

Suggested references (as listed on the product page):

- Batson, R. (1984). Voyager 1 and 2 Atlas of Six Saturnian Satellites (NASA-SP-474). Washington, DC: National Aeronautics and Space Administration (NASA). https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/19840027171.pdf
- Greely, R., & Batson, R. (2007). Planetary Mapping. (ISBN 0-521-30774-0). New York, NY: Cambridge University Press.
- Roatsch, T., Kersten, E., Matz, K.-D., Scholten, F., & Porco, C. C. (2016). Cartography of the medium-sized saturnian satellites based on Cassini-ISS images. Paper presented at the Enceladus and the Icy Moons of Saturn Conference, Lunar and Planetary Institute, Boulder, CO. https://www.hou.usra.edu/meetings/enceladus2016/pdf/3032.pdf
- Schnek, P. (2016). Global color and cartographic mapping of Saturn’s midsize icy moons. Paper presented at the Enceladus and the Icy Moons of Saturn Conference, Lunar and Planetary Institute, Boulder, CO. https://www.hou.usra.edu/meetings/enceladus2016/pdf/3053.pdf

### Rhea (`rhea.jpg`)

- Product: [Rhea Cassini - Voyager Global Mosaic 417m](https://astrogeology.usgs.gov/search/map/rhea_cassini_voyager_global_mosaic_417m)
- File downloaded: https://planetarymaps.usgs.gov/mosaic/Rhea_Cassini_Voyager_mosaic_global_417m.tif
- Access constraints: Public domain; use constraints: Please cite authors
- Authors: T. Roatsch, E. Kersten, A. Hoffmeister, M. Wahlisch
- Originators: NASA, JPL, Space Science Institute
- Publisher: USGS Astrogeology Science Center
- Source data: Map of Rhea - March 2012
- Source archive: https://pds-imaging.jpl.nasa.gov/volumes/iss.html, https://pds-imaging.jpl.nasa.gov/volumes/voyager.html#vgrISSEDR-J, https://pds-imaging.jpl.nasa.gov/portal/cassini_mission.html, https://pds-imaging.jpl.nasa.gov/portal/voyager_mission.html

Suggested references (as listed on the product page):

- Batson, R. (1984). Voyager 1 and 2 Atlas of Six Saturnian Satellites (NASA-SP-474). Washington, DC: National Aeronautics and Space Administration (NASA). https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/19840027171.pdf
- Greely, R., & Batson, R. (2007). Planetary Mapping. (ISBN 0-521-30774-0). New York, NY: Cambridge University Press.
- National Aeronautics and Space Agency (NASA) Jet Propulsion Laboratory (JPL) (2011). Photojournal: PIA12821: Map of Rhea - January 2011. https://photojournal.jpl.nasa.gov/catalog/PIA12821
- Roatsch, T., Kersten, E., Matz, K.-D., Scholten, F., & Porco, C. C. (2016). Cartography of the medium-sized saturnian satellites based on Cassini-ISS images. Paper presented at the Enceladus and the Icy Moons of Saturn Conference, Lunar and Planetary Institute, Boulder, CO. https://www.hou.usra.edu/meetings/enceladus2016/pdf/3032.pdf

### Titan (`titan.jpg`)

- Product: [Titan Cassini ISS Global Mosaic 4005m](https://astrogeology.usgs.gov/search/map/titan_cassini_iss_global_mosaic_4005m)
- File downloaded: https://planetarymaps.usgs.gov/mosaic/Titan_ISS_P19658_Mosaic_Global_4km.tif
- Access constraints: None; use constraints: Please cite authors
- Authors: Cassini ISS Team
- Originators: NASA/JPL-Caltech/SSI
- Publisher: USGS Astrogeology Science Center
- Published: 2015-10-10
- Source data: Map of Titan - June 2015
- Source archive: https://pds-imaging.jpl.nasa.gov/volumes/iss.html, https://pds-imaging.jpl.nasa.gov/portal/cassini_mission.html

Suggested references (as listed on the product page):

- Perry, J., McEwen, A., Fussner, S., Turtle, E., West, R., Porco, C., Knowles, B., Dawson, D., & Cassini ISS Team (2005). Processing ISS images of Titan's Surface. Paper presented at the 36th Lunar and Planetary Science Conference, Lunar and Planetary Institute, Houston, TX. https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/20050173947.pdf
- Porco, C., Baker, E., Barbara, J., Beurle, K., Brahic, A., Burns, J. A., Charnoz, S., et al. (2005). Imaging of Titan from the Cassini Spacecraft. Nature, 434, 159-168. https://doi.org/10.1038/nature03436
- Porco C. C., West, R. A., Squyres, S., McEwan, A., Thomas, P., Murray, C. D., Delgenio, A., et al. (2004). Cassini Imaging Science: Instrument Characteristics and Anticipated Scientific Investigations at Saturn. In Russell C.T. (Eds.), The Cassini-Huygens Mission (pp. 363-347). Dordrecht, Netherlands: Springer. https://doi.org/10.1007/1-4020-3874-7_6
- Roatsch, T., Kersten, E., Matz, K.-D., Scholten, F., & Porco, C. C. (2016). Cartography of the medium-sized saturnian satellites based on Cassini-ISS images. Paper presented at the Enceladus and the Icy Moons of Saturn Conference, Lunar and Planetary Institute, Boulder, CO. https://www.hou.usra.edu/meetings/enceladus2016/pdf/3032.pdf

### Iapetus (`iapetus.jpg`)

- Product: [Iapetus Cassini - Voyager Global Mosaic 803m](https://astrogeology.usgs.gov/search/map/iapetus_cassini_voyager_global_mosaic_803m)
- File downloaded: https://planetarymaps.usgs.gov/mosaic/Iapetus_Cassini_Voyager_mosaic_global_783m.tif
- Access constraints: Public domain; use constraints: Please cite authors
- Originators: Space Science Institute, Cassini Team, Jet Propulsion Laboratory
- Publisher: USGS Astrogeology Science Center
- Source data: Map of Iapetus – May 2008
- Source archive: https://pds-imaging.jpl.nasa.gov/volumes/iss.html, https://pds-imaging.jpl.nasa.gov/volumes/voyager.html#vgrISSEDR-J, https://pds-imaging.jpl.nasa.gov/portal/cassini_mission.html, https://pds-imaging.jpl.nasa.gov/portal/voyager_mission.html

Suggested references (as listed on the product page):

- Batson, R. (1984). Voyager 1 and 2 Atlas of Six Saturnian Satellites (NASA-SP-474). Washington, DC: National Aeronautics and Space Administration (NASA). https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/19840027171.pdf
- Greely, R., & Batson, R. (2007). Planetary Mapping. (ISBN 0-521-30774-0). New York, NY: Cambridge University Press.
- National Aeronautics and Space Agency (NASA) Jet Propulsion Laboratory (JPL) (2008). PIA08406: Map of Iapetus - January 2008. https://photojournal.jpl.nasa.gov/catalog/PIA08406
- Porco C. C., West, R. A., Squyres, S., McEwan, A., Thomas, P., Murray, C. D., Delgenio, A., et al. (2004) Cassini Imaging Science: Instrument Characteristics and Anticipated Scientific Investigations at Saturn. In: Russell C.T. (eds) The Cassini-Huygens Mission. Springer, Dordrecht. https://doi.org/10.1007/1-4020-3874-7_6
- Roatsch, T., Kersten, E., Matz, K.-D., Scholten, F., & Porco, C. C. (2016). Cartography of the medium-sized saturnian satellites based on Cassini-ISS images. Paper presented at the Enceladus and the Icy Moons of Saturn Conference, Lunar and Planetary Institute, Boulder, CO. https://www.hou.usra.edu/meetings/enceladus2016/pdf/3032.pdf

### Triton (`triton.jpg`)

- Product: [Triton Voyager 2 Global Color Mosaic 600m](https://astrogeology.usgs.gov/search/map/triton_voyager_2_global_color_mosaic_600m)
- File downloaded: https://planetarymaps.usgs.gov/mosaic/Triton_Voyager2_ClrMosaic_GlobalFill_600m.tif
- Access constraints: public domain; use constraints: Please cite authors
- Authors: Lunar and Planetary Institute
- Originators: NASA, Jet Propulsion Laboratory, Dr. Paul Schenk
- Publisher: USGS Astrogeology Science Center
- Published: 2014-08-21
- Source data: Voyager EDRs
- Source archive: http://pds-imaging.jpl.nasa.gov/volumes/voyager.html, https://pds-imaging.jpl.nasa.gov/portal/voyager_mission.html

Suggested references (as listed on the product page):

- Abelson, P. H. (1989). Voyager 2 at Neptune and Triton. Science, 246(4936), 1369. https://doi.org/10.1126/science.246.4936.1369
- Batson, R. (1984). Voyager 1 and 2 Atlas of Six Saturnian Satellites (NASA-SP-474). Washington, DC: National Aeronautics and Space Administration (NASA). https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/19840027171.pdf
- Greely, R., & Batson, R. (2007). Planetary Mapping. (ISBN 0-521-30774-0). New York, NY: Cambridge University Press.
- National Aeronautics and Space Agency (NASA) Jet Propulsion Laboratory (JPL) (2014). Photojournal: PIA18668: Map of Triton. https://photojournal.jpl.nasa.gov/catalog/PIA18668
- Smith, B. A., Soderblom, L. A., Banfield, D., Barnet, C., Basilevsky, A. T., Beebe, R. F., Bollinger, K., et al. (1989). Voyager 2 at Neptune: Imaging science results. Science, 246(4936), 1422-1449. https://doi.org/10.1126/science.246.4936.1422
- Stone, E. C., & Miner, E. D. (1989). The Voyager 2 encounter with the Neptunian System. Science, 246(4936), 1417-1421. https://doi.org/10.1126/science.246.4936.1417

### Pluto (`pluto.jpg`)

- Product: [Pluto New Horizons LORRI - MVIC Global Mosaic 300m](https://astrogeology.usgs.gov/search/map/pluto_new_horizons_lorri_mvic_global_mosaic_300m)
- File downloaded: https://planetarymaps.usgs.gov/mosaic/Pluto_NewHorizons_Global_Mosaic_300m_Jul2017_8bit.tif
- Access constraints: None; use constraints: Please cite authors
- Authors: New Horizons Team
- Originators: NASA, Johns Hopkins University Applied Physics Laboratory, Southwest Research Institute, Lunar and Planetary Institute
- Publisher: USGS Astrogeology Science Center
- Published: 2017-07-14
- Source data: Pluto's Surface in Detail
- Source archive: https://pds-smallbodies.astro.umd.edu/holdings/nh-p_psa-lorri_mvic-5-geophys-v1.0/dataset.html, https://pds-smallbodies.astro.umd.edu/data_sb/missions/newhorizons/index.shtml

Suggested references (as listed on the product page):

- Moore, J. M., McKinnon, W. B., Spencer, J. R., Howard, A. D., Schenk, P. M., Beyer, R. A., New Horizons Science Team, et al. (2016). The Geology of Pluto and Charon Through the Eyes of New Horizons. Science, 351(6279), 284-1293. https://doi.org/10.1126/science.aad7055
- Schenk, P. M., Beyer, R. A., McKinnon, W. B., Moore, J. M., Spencer, J. R., White, O. L., New Horizons Geology and Geophysics Investigation Team, et al. (2018). Basin, Fractures and Volcanoes: Global Cartography and Topography of Pluto from New Horizons. Icarus, 314, 400-433. https://doi.org/10.1016/j.icarus.2018.06.008

### Charon (`charon.jpg`)

- Product: [Charon New Horizons LORRI MVIC Global Mosaic 300m](https://astrogeology.usgs.gov/search/map/charon_new_horizons_lorri_mvic_global_mosaic_300m)
- File downloaded: https://planetarymaps.usgs.gov/mosaic/Charon_NewHorizons_Global_Mosaic_300m_Jul2017_8bit.tif
- Access constraints: None; use constraints: Please cite authors
- Authors: New Horizons Team
- Originators: NASA, Johns Hopkins University Applied Physics Laboratory, Southwest Research Institute, Lunar and Planetary Institute
- Publisher: USGS Astrogeology Science Center
- Published: 2017-07-14
- Source data: Charon's Surface in Detail
- Source archive: https://pds-smallbodies.astro.umd.edu/holdings/nh-p_psa-lorri_mvic-5-geophys-v1.0/dataset.html, https://pds-smallbodies.astro.umd.edu/data_sb/missions/newhorizons/index.shtml

Suggested references (as listed on the product page):

- Moore, J. M., McKinnon, W. B., Spencer, J. R., Howard, A. D., Schenk, P. M., Beyer, R. A., Nimmo, F., et al. (2016). The Geology of Pluto and Charon Through the Eyes of New Horizons. Science, 351(6279), 1284-1293. https://10.1126/science.aad7055
- Schenk, P., Beyer, R. A., McKinnon, W. B., Moore, J. M., Spencer, J. R., White, O. L., New Horizons Geology and Geophysics Investigation Team, et al. (2018). Breaking Up is Hard to Do: Global Cartography and Topography of Charon from New Horizons. Icarus, 315, 124-145. https://doi.org/10.1016/j.icarus.2018.06.010

## Still open

Tracked in issue #13; none of these block using the images, but they are not
settled:

- Whether "None" in an Astropedia constraint field means "no restriction" or "not
  filled in" (Mercury, Ceres, Europa, Titan, Pluto, Charon, and the use constraint of
  the others marked "None"). The Astropedia "About" page does not define it.
- The USGS policy quotes were retrieved by a fetch agent, not read directly by us, and
  they do not cover NASA-mission data that USGS hosts (see "General reuse terms").
- Björn Jónsson's terms (Jupiter, Saturn, Neptune) are informal text on a personal site
  ("publicly available ... please mention their origin"), not a license. He also asks to
  see uses of his maps.
- Jupiter's map states System III longitudes but not which way they run (we assume
  east to the right); Neptune's north (above ~50N) is fictional; Uranus is a placeholder.
- Callisto's Astropedia page lists no references. (Reference lists for the other 16
  products were re-parsed from the pages' own structure, one citation per entry.)

