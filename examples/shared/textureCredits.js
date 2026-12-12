/**
 * Image sources and credits for every surface texture in textures/, shown by
 * creditsPopup.js. Keyed by SPICE body id (the same ids as SURFACE_TEXTURES in
 * surfaceTextures.js). Keep this in step with textures/CREDITS.md, which has the
 * same information with more notes; if you add or change a texture, update both.
 */
export const TEXTURE_CREDITS = {
  "399": {
    "name": "Earth",
    "file": "earth.jpg",
    "group": "nasa",
    "title": "Blue Marble: Next Generation, September 2004 (5400x2700)",
    "page": "https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/",
    "download": "https://assets.science.nasa.gov/content/dam/science/esd/eo/images/bmng/bmng-base/september/world.200409.3x5400x2700.jpg",
    "credit": "NASA Earth Observatory. Blue Marble: Next Generation was produced by Reto Stöckli, NASA Earth Observatory (NASA Goddard Space Flight Center); NASA image courtesy Reto Stöckli and Robert Simmon.",
    "terms": [
      "The NASA page says: \"Anyone using or republishing Blue Marble: Next Generation please credit “NASA Earth Observatory.”\""
    ],
    "notes": [
      "Used at its downloaded size."
    ],
    "refs": [
      "The Blue Marble Next Generation - A true color Earth dataset including seasonal dynamics from MODIS (PDF linked from the NASA page for acknowledgments)."
    ]
  },
  "301": {
    "name": "Moon",
    "file": "moon.jpg",
    "group": "nasa",
    "title": "CGI Moon Kit (NASA SVS 4720): LROC WAC color mosaic (2048x1024)",
    "page": "https://svs.gsfc.nasa.gov/4720/",
    "download": "https://svs.gsfc.nasa.gov/vis/a000000/a004700/a004720/lroc_color_2k.jpg",
    "credit": "NASA's Scientific Visualization Studio. Visualizer: Ernie Wright (STC). Scientist: Noah Petro (NASA/GSFC). Data: LROC WAC Color Mosaic (Lunar Reconnaissance Orbiter Camera).",
    "terms": [
      "The SVS page says: \"Please give credit for this item to: NASA's Scientific Visualization Studio\"."
    ],
    "notes": [
      "Used at its downloaded size."
    ],
    "refs": []
  },
  "599": {
    "name": "Jupiter",
    "file": "jupiter.jpg",
    "group": "jonsson",
    "title": "A Voyager 2 map of Jupiter (Björn Jónsson), June 30, 1979, 5760x2880",
    "page": "https://bjj.mmedia.is/data/jupiter_vgr2_ov/index.html",
    "download": "https://bjj.mmedia.is/data/jupiter_vgr2_ov/jupiter_vgr2_ov_19790630.jpg",
    "credit": "Björn Jónsson. Built from 126 Voyager 2 narrow-angle images (orange and violet filters) taken on June 30, 1979 from about 8.7 million km, with synthetic green; calibrated images from the Ring-Moon Systems Node of NASA's Planetary Data System.",
    "terms": [],
    "notes": [
      "Shows Jupiter as it looked in 1979. Small gaps near the poles (mostly the south) are filled with smooth featureless dummy data, per the author.",
      "The author gives longitudes in System III with 0 at the left/right edges and 180 at the center; the image was rolled so longitude 0 is at the center, assuming the usual east-to-the-right layout (the page does not say which way longitude runs). Latitudes were resampled from planetographic to planetocentric for a spherical body, and the image was downsampled to 4096x2048."
    ],
    "refs": []
  },
  "699": {
    "name": "Saturn",
    "file": "saturn.jpg",
    "group": "jonsson",
    "title": "A map of Saturn (Björn Jónsson), Cassini south and Voyager 2 north, 2880x1440",
    "page": "https://bjj.mmedia.is/data/saturn/",
    "download": "https://bjj.mmedia.is/data/saturn/saturn.jpg",
    "credit": "Björn Jónsson. Built from 56 Cassini images (southern hemisphere, September 2004) and the northern half of a 2002 map made from 31 Voyager 2 images; data from NASA's Planetary Data System.",
    "terms": [],
    "notes": [
      "Longitude 0 (the source's left edge) was moved to the center, and latitudes were resampled from planetographic to planetocentric for a spherical body.",
      "The author describes the map as a work in progress with some faint seams."
    ],
    "refs": []
  },
  "799": {
    "name": "Uranus",
    "file": "uranus.jpg",
    "group": "",
    "title": "Placeholder: solid #0087d5 swatch (not a map)",
    "page": "https://space.jpl.nasa.gov/tmaps/uranus.html",
    "download": "",
    "credit": "Color value from JPL's Solar System Simulator texture maps (Uranus texture: data source \"fictional\", creator Seal, owner JPL/Caltech).",
    "terms": [
      "No JPL file is redistributed; only the published color value is used."
    ],
    "notes": [
      "There is no real global map of Uranus; this is a flat color, not surface data."
    ],
    "refs": []
  },
  "899": {
    "name": "Neptune",
    "file": "neptune.jpg",
    "group": "jonsson",
    "title": "A map of Neptune (Björn Jónsson), Voyager 2, August 1989, 1800x900",
    "page": "https://bjj.mmedia.is/data/neptune/",
    "download": "https://bjj.mmedia.is/data/neptune/neptune.jpg",
    "credit": "Björn Jónsson. Built from 27 Voyager 2 images (9 sets, orange/green/blue filters) taken in August 1989; data from NASA's Planetary Data System.",
    "terms": [],
    "notes": [
      "The north polar region above roughly 50N is fictional: Voyager 2 saw only the southern hemisphere, and the author filled the north by cloning southern regions.",
      "Shows Neptune as it looked in 1989. Longitude 0 (the source's left edge) was moved to the center and latitudes resampled to planetocentric."
    ],
    "refs": []
  },
  "199": {
    "name": "Mercury",
    "file": "mercury.jpg",
    "group": "usgs",
    "title": "Mercury MESSENGER MDIS Basemap MD3 Color Global Mosaic 665m",
    "page": "https://astrogeology.usgs.gov/search/map/mercury_messenger_mdis_basemap_md3_color_global_mosaic_665m",
    "download": "https://planetarymaps.usgs.gov/mosaic/Mercury_MESSENGER_MDIS_Basemap_MD3Color_Mosaic_Global_665m.tif",
    "credit": "Authors: Applied Coherent Technology Corporation. Originators: NASA, Johns Hopkins Applied Physics Laboratory, Arizona State University, Carnegie Science. Published by: USGS Astrogeology Science Center (2016-05-13).",
    "terms": [
      "On its Astropedia page: access constraints: None; use constraints: Please cite authors"
    ],
    "notes": [
      "Downsampled to at most 4096x2048 and re-centered so east longitude 0 is the middle column."
    ],
    "refs": [
      "MESSENGER Mercury Dual Imaging System (MDIS) Experiment Data Record (EDR) Software Interface Specification (SIS) document, The Johns Hopkins University, APL, V2T, Jun. 28, 2015. Hawkins, S.E., III, et al., The Mercury Dual Imaging System on the MESSENGER Spacecraft, Space Sci Rev 131: 247–338, DOI 10.1007/s11214-007-9266-3, 2007. Denevi, B.W. et al., Final calibration and multispectral map products from the Mercury Dual Imaging System Wide-Angle Camera on MESSENGER, Lunar Planet. Sci 47, abstract #1264."
    ]
  },
  "299": {
    "name": "Venus",
    "file": "venus.jpg",
    "group": "usgs",
    "title": "Venus Magellan Global C3-MDIR Synthetic Color Mosaic 4641m",
    "page": "https://astrogeology.usgs.gov/search/map/venus_magellan_global_c3_mdir_synthetic_color_mosaic_4641m",
    "download": "https://planetarymaps.usgs.gov/mosaic/Venus_Magellan_C3-MDIR_Colorized_Global_Mosaic_4641m.tif",
    "credit": "Authors: USGS Astrogeology Science Center. Originators: PDS Geosciences Node. Published by: USGS Astrogeology Science Center.",
    "terms": [
      "On its Astropedia page: access constraints: public domain; use constraints: None"
    ],
    "notes": [
      "Downsampled to at most 4096x2048 and re-centered so east longitude 0 is the middle column."
    ],
    "refs": [
      "Ford, J. P., Plaut, J. J., Weitz, C. M., Farr, T. G., Senske, D. A., Stofan, E. R., Michaels, G., & Parker, T. J. (1993).",
      "Guide to Magellan Image Interpretation.",
      "JPL Publication 93-24 pp. 1-18. https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/19940013181.pdf",
      "Ford, J. P., Blom, R. G., Crisp, J. A., Elachi, C., Farr, T. G., Saunders, R. S., Theilig, E. E., et al. (1989).",
      "Spaceborne Radar Observations, a guide for Magellan radar-image analysis. JPL Publication 89-41. https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/19900013510.pdf"
    ]
  },
  "499": {
    "name": "Mars",
    "file": "mars.jpg",
    "group": "usgs",
    "title": "Mars Viking Global Color Mosaic 925m",
    "page": "https://astrogeology.usgs.gov/search/map/mars_viking_global_color_mosaic_925m",
    "download": "https://planetarymaps.usgs.gov/mosaic/Mars_Viking_ClrMosaic_global_925m.tif",
    "credit": "Authors: USGS Astrogeology Science Center. Originators: Planetary Data System. Published by: USGS Astrogeology Science Center.",
    "terms": [
      "On its Astropedia page: access constraints: public domain; use constraints: None"
    ],
    "notes": [
      "Downsampled to at most 4096x2048 and re-centered so east longitude 0 is the middle column."
    ],
    "refs": [
      "Batson, R. M., & Eliason, E. M. (1991). Digital Maps of Mars. Photogrammetric Engineering & Remote Sensing, 61(12), 1499–1507. https://www.asprs.org/wp-content/uploads/pers/1995journal/dec/1995_dec_1499-1507.pdf",
      "Eric Eliason, Raymond Batson, Anthony Manley, Mars Mosaicked Digital Image Model (MDIM) and Digital Terrain Model (DTM), \"Mission to Mars\", USA_NASA_PDS_VO_2001-2007, \"VO1/VO2-M-VIS-5-DIM-V1.0\", NASA Planetary Data System, 2001. http://pdsimage.wr.usgs.gov/Missions/Viking_Orbiter/vo_2007",
      "Kirk, R. L., Archinal, B. A., Lee, E. M., Davies, M. E., Colvin, T. R., & Duxbury, T. C. (2001). Global image mosaics of Mars: Assessment of geodetic accuracy. Paper presented at the 32nd Lunar Planetary Science Conference, Lunar Planetary Institute, Houston, TX. https://www.lpi.usra.edu/meetings/lpsc2003/pdf/1485.pdf Williams, D. R. (2018). Viking Mission to Mars. https://nssdc.gsfc.nasa.gov/planetary/viking.html",
      "Wu, S. S. C., & Doyle, F. J. (1990). Topographic mapping. In Greeley, R. & Batson, R. M., (Eds.), Planetary Mapping (pp. 169-207). New York, Cambridge University Press. ISBN 0-521-30774-0 Wu, S. S. C., & Schafer, F. J. (1984). Mars control network. In Technical papers of the 50th annual meeting of the American Society of Photogrammetry (Vol. 2, pp. 456-463). Washington, DC: American Congress on Surveying and Mapping. ISBN 0937294713"
    ]
  },
  "2000001": {
    "name": "Ceres",
    "file": "ceres.jpg",
    "group": "usgs",
    "title": "Ceres Dawn FC Global Mosaic 400m",
    "page": "https://astrogeology.usgs.gov/search/map/ceres_dawn_fc_global_mosaic_400m",
    "download": "https://planetarymaps.usgs.gov/mosaic/Ceres_Dawn_FC_DLR_global_20ppd_Oct2015.tif",
    "credit": "Authors: NASA/JPL-Caltech/UCLA/MPS/DLR/IDA. Originators: USGS Astrogeology Science Center. Published by: USGS Astrogeology Science Center (2015-10-20).",
    "terms": [
      "On its Astropedia page: access constraints: None; use constraints: Please cite authors"
    ],
    "notes": [
      "Downsampled to at most 4096x2048 and re-centered so east longitude 0 is the middle column."
    ],
    "refs": [
      "Polanskey, C., Joy, S., & Raymond, C. (2016).",
      "Dawn Ceres Mission: Science Operations Performance.",
      "Paper presented at the SpaceOps Conference, Daejeon, Korea. https://arc.aiaa.org/doi/abs/10.2514/6.2016-2442",
      "Preusker, F., Scholten, F., Matz, K. D., Elgner, S., Jaumann, R., Roatsch, T., Joy, S. P., Polanskey, C. A., Raymond, C. A., & Russell, C. T. (2016).",
      "Dawn at Ceres - Shape model and rotational state.",
      "Paper presented at the 47th Lunar and Planetary Science Conference, Lunar and Planetary Institute, Houston, TX. http://www.hou.usra.edu/meetings/lpsc2016/pdf/1954.pdf",
      "Raymond, C. A., Jaumann, R., Nathues, A., Sierks, H., Roatsch, R., Preusker, F., Scholten, F., et al. (2011). The Dawn Topography Investigation. In Russell, C. & Raymond, C. (Eds.),",
      "The Dawn Mission to Minor Planets 4 Vesta and 1 Ceres (pp. 487-510). New York, NY: Springer. https://doi.org/10.1007/978-1-4614-4903-4_16",
      "Roatsch, T., Kersten, E., Matz, K.-D., Preusker, F., Scholten, F., Jaumann, R., Raymond, C. A., & Russell, C. T. (2016). High-resolution Ceres High Altitude Mapping Orbit Atlas derived from Dawn Framing Camera images.",
      "Planetary and Space Sciences, 125, 103-107. https://doi.org/10.1016/j.pss.2016.05.011"
    ]
  },
  "501": {
    "name": "Io",
    "file": "io.jpg",
    "group": "usgs",
    "title": "Io Galileo SSI / Voyager Color Merged Global Mosaic 1km",
    "page": "https://astrogeology.usgs.gov/search/map/io_galileo_ssi_voyager_color_merged_global_mosaic_1km",
    "download": "https://planetarymaps.usgs.gov/mosaic/Io_GalileoSSI-Voyager_Global_Mosaic_ClrMerge_1km.tif",
    "credit": "Authors: USGS Astrogeology Science Center. Originators: Planetary Data System. Published by: USGS Astrogeology Science Center.",
    "terms": [
      "On its Astropedia page: access constraints: public domain; use constraints: None"
    ],
    "notes": [
      "Downsampled to at most 4096x2048 and re-centered so east longitude 0 is the middle column."
    ],
    "refs": [
      "Belton, M.J.S., Klaasen, K.P., Clary, M.C., Anderson, J.L., Anger, C.D., Carr, M.H., Chapman, C.R., Davies, M.E., Greeley, R., and Anderson, D. 1992. The Galileo Solid-State Imaging experiment. Space Science Reviews 60. doi:10.1007/BF00216864",
      "Williams, D.A., Keszthelyi, L.P., Crown, D.A., Yff, J.A., Jaeger, W.L., Schenk, P.M., Geissler, P.E., and Becker, T.L. 2011. Volcanism on Io: New insights from global geologic mapping. Icarus 214. doi:10.1016/j.icarus.2011.05.007",
      "Becker, T.L. and Geissler, P.E. 2005. Galileo Global Color Mosaics of Io. Lunar and Planetary Institute Science Conference Abstracts 36. URL: http://www.lpi.usra.edu/meetings/lpsc2005/pdf/1862.pdf",
      "P.E. Geissler, A.S. McEwen, L. Keszthelyi, R. Lopes-Gautier, J. Granahan, D.P. Simonelli, 1999, Global color variations on Io, Icarus, 140 (1999), pp. 265–282. URL: http://www.sciencedirect.com/science/article/pii/S0019103511001710",
      "Veeder, G.J., Davies, A.G., Matson, D.L., and Johnson, T.V. 2009. Io: Heat flow from dark volcanic fields. Icarus 204. doi:10.1016/j.icarus.2009.06.027",
      "Barth, B., Radebaugh, J., and Christiansen, E.H., 2009, Classification of Io's Paterae: Active vs Inactive. Lunar and Planetary Institute Science Conference 40."
    ]
  },
  "502": {
    "name": "Europa",
    "file": "europa.jpg",
    "group": "usgs",
    "title": "Europa Voyager - Galileo SSI Global Mosaic 500m",
    "page": "https://astrogeology.usgs.gov/search/map/europa_voyager_galileo_ssi_global_mosaic_500m",
    "download": "https://planetarymaps.usgs.gov/mosaic/Europa_Voyager_GalileoSSI_global_mosaic_500m.tif",
    "credit": "Authors: Tammy Becker. Originators: Archinal, B., Colvin, T, Davies, M, Gitlin, A., Kirk, R., Weller, L.. Published by: USGS Astrogeology Science Center (2010-01-01).",
    "terms": [
      "On its Astropedia page: access constraints: None; use constraints: None"
    ],
    "notes": [
      "Downsampled to at most 4096x2048 and re-centered so east longitude 0 is the middle column."
    ],
    "refs": [
      "Batson, R. (1984).",
      "Voyager 1 and 2 Atlas of Six Saturnian Satellites (NASA-SP-474). Washington, DC: National Aeronautics and Space Administration (NASA). https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/19840027171.pdf",
      "Belton, M. J. S., Klaasen, K. P., Clary, M. C., Anderson, J. L., Anger, C. D., Carr, M. H., Chapman, C. R., et al. (1992). The Galileo Solid-State Imaging experiment.",
      "Space Science Reviews, 60 (1-4), 413-455. https://doi.org/10.1007/BF00216864",
      "Greely, R., & Batson, R. (2007). Planetary Mapping. (ISBN 0-521-30774-0). New York, NY: Cambridge University Press. U.S. Geological Survey (2002).",
      "Controlled Photomosaic Map of Europa, Je 15M CMN. (U.S. Geological Survey Geologic Investigations Series I–2757). Flagstaff, AZ: US Geological Survey. http://pubs.usgs.gov/imap/i2757"
    ]
  },
  "503": {
    "name": "Ganymede",
    "file": "ganymede.jpg",
    "group": "usgs",
    "title": "Ganymede Voyager - Galileo SSI Color Global Mosaic 1.4km",
    "page": "https://astrogeology.usgs.gov/search/map/ganymede_voyager_galileo_ssi_color_global_mosaic_1_4km",
    "download": "https://planetarymaps.usgs.gov/mosaic/Ganymede_Voyager_GalileoSSI_Global_ClrMosaic_1435m.tif",
    "credit": "Authors: USGS Astrogeology Science Center. Published by: USGS Astrogeology Science Center.",
    "terms": [
      "On its Astropedia page: access constraints: Public domain; use constraints: None"
    ],
    "notes": [
      "Downsampled to at most 4096x2048 and re-centered so east longitude 0 is the middle column."
    ],
    "refs": [
      "Batson, R. M. (1984).",
      "Voyager 1 and 2 Atlas of Six Saturnian Satellites (NASA-SP-474). Washington, DC: National Aeronautics and Space Administration (NASA). https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/19840027171.pdf",
      "Batson, R. M. (1987). Digital cartography of the planets—New methods, its status, and its future.",
      "Photogrammetric Engineering and Remote Sensing, 53 (9), 1211–1218. Becker, T. L., Archinal, B. A., Colvin, T., Davies, M., Gitlin, A., Kirk, R. L., & Weller, L. (2001).",
      "Final digital global maps of Ganymede, Europa, and Callisto.",
      "Paper presented at the 32nd Lunar and Planetary Science Conference, Lunar and Planetary Institute, Houston, TX. https://www.lpi.usra.edu/meetings/lpsc2001/pdf/2009.pdf",
      "Gaddis, L. R., Anderson, J., Becker, K., Becker, T., Cook, D., Edwards, K., Eliason, E., et al. (1997).",
      "An overview of the Integrated Software for Imaging Spectrometers (ISIS).",
      "Paper presented at the 28th Lunar and Planetary Science Conference, Lunar and Planetary Institute, Houston, TX. https://www.lpi.usra.edu/meetings/lpsc97/pdf/1226.pdf",
      "Greely, R., & Batson, R. (2007). Planetary Mapping. (ISBN 0-521-30774-0). New York, NY: Cambridge University Press. Kirk, R. L., Thompson, K. T., Becker, T. L., & Lee, E. M. (2000).",
      "Photometric modeling for planetary cartography.",
      "Paper presented at the 31st Lunar and Planetary Science Conference, Lunar and Planetary Institute, Houston, TX. https://www.lpi.usra.edu/meetings/lpsc2000/pdf/2025.pdf",
      "McEwen, A. S. (1991). Photometric functions for photoclinometry and other applications. Icarus, 92, 298–311. https://doi.org/10.1016/0019-1035(91)90053-V"
    ]
  },
  "504": {
    "name": "Callisto",
    "file": "callisto.jpg",
    "group": "usgs",
    "title": "Callisto Galileo/Voyager Global Mosaic 1km",
    "page": "https://astrogeology.usgs.gov/search/map/callisto_galileo_voyager_global_mosaic_1km",
    "download": "https://planetarymaps.usgs.gov/mosaic/Callisto_Voyager_GalileoSSI_global_mosaic_1km.tif",
    "credit": "Originators: USGS Astrogeology Science Center. Published by: USGS Astrogeology Science Center.",
    "terms": [
      "On its Astropedia page: access constraints: public domain; use constraints: None"
    ],
    "notes": [
      "Downsampled to at most 4096x2048 and re-centered so east longitude 0 is the middle column."
    ],
    "refs": []
  },
  "602": {
    "name": "Enceladus",
    "file": "enceladus.jpg",
    "group": "usgs",
    "title": "Enceladus Cassini Global Mosaic 110m",
    "page": "https://astrogeology.usgs.gov/search/map/enceladus_cassini_global_mosaic_110m",
    "download": "https://planetarymaps.usgs.gov/mosaic/Enceladus_Cassini_mosaic_global_110m.tif",
    "credit": "Originators: Cassini Team, Jet Propulsion Laboratory, Space Science Institute. Published by: USGS Astrogeology Science Center (2018-10-22).",
    "terms": [
      "On its Astropedia page: access constraints: Public domain; use constraints: Please cite authors"
    ],
    "notes": [
      "Downsampled to at most 4096x2048 and re-centered so east longitude 0 is the middle column."
    ],
    "refs": [
      "Bland, M. T., Becker, T. L., Edmundson, K. L., Roatsch, T., Archinal, B. A., Takir, D., Patterson, G. W., et al. (2018). A new Enceladus global control network, image mosaic, and updated pointing kernels from Cassini's 13‐year mission.",
      "Earth and Space Science, 5 (10), 604–621. https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2018EA000399",
      "Roatsch, T., Kersten, E., Matz, K.-D., Scholten, F., & Porco, C. C. (2016).",
      "Cartography of the medium-sized saturnian satellites based on Cassini-ISS images.",
      "Paper presented at the Enceladus and the Icy Moons of Saturn Conference, Lunar and Planetary Institute, Boulder, CO. https://www.hou.usra.edu/meetings/enceladus2016/pdf/3032.pdf",
      "Porco C. C., West, R. A., Squyres, S., McEwan, A., Thomas, P., Murray, C. D., Delgenio, A., et al. (2004). Cassini Imaging Science: Instrument Characteristics and Anticipated Scientific Investigations at Saturn. In: Russell C. T. (Eds.),",
      "The Cassini-Huygens Mission.",
      "Dordrecht, Netherlands: Springer. https://doi.org/10.1007/1-4020-3874-7_6"
    ]
  },
  "603": {
    "name": "Tethys",
    "file": "tethys.jpg",
    "group": "usgs",
    "title": "Tethys Cassini Global Mosaic 293m",
    "page": "https://astrogeology.usgs.gov/search/map/tethys_cassini_global_mosaic_293m",
    "download": "https://planetarymaps.usgs.gov/mosaic/Tethys_Cassini_mosaic_global_293m.tif",
    "credit": "Authors: Roatsch, T., Kersten, E., Hoffmeister, A., Wahlisch, M.. Originators: NASA, JPL, Space Science Institute. Published by: USGS Astrogeology Science Center.",
    "terms": [
      "On its Astropedia page: access constraints: Public domain; use constraints: Please cite authors"
    ],
    "notes": [
      "Downsampled to at most 4096x2048 and re-centered so east longitude 0 is the middle column."
    ],
    "refs": [
      "National Aeronautics and Space Agency (NASA) (2018). Here's Looking at You, Tethys. https://solarsystem.nasa.gov/resources/17590/heres-looking-at-you-tethys/",
      "National Aeronautics and Space Agency (NASA) Jet Propulsion Laboratory (JPL) (2010). Photojournal: PIA12560: Map of Tethys - February 2010. https://photojournal.jpl.nasa.gov/catalog/PIA12560"
    ]
  },
  "604": {
    "name": "Dione",
    "file": "dione.jpg",
    "group": "usgs",
    "title": "Dione Cassini - Voyager Global Mosaic 154m",
    "page": "https://astrogeology.usgs.gov/search/map/dione_cassini_voyager_global_mosaic_154m",
    "download": "https://planetarymaps.usgs.gov/mosaic/Dione_Cassini_Voyager_mosaic_global_154m.tif",
    "credit": "Originators: NASA, JPL, Space Science Institute. Published by: USGS Astrogeology Science Center.",
    "terms": [
      "On its Astropedia page: access constraints: Public domain; use constraints: Please cite authors"
    ],
    "notes": [
      "Downsampled to at most 4096x2048 and re-centered so east longitude 0 is the middle column."
    ],
    "refs": [
      "Batson, R. (1984).",
      "Voyager 1 and 2 Atlas of Six Saturnian Satellites (NASA-SP-474). Washington, DC: National Aeronautics and Space Administration (NASA). https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/19840027171.pdf",
      "Greely, R., & Batson, R. (2007). Planetary Mapping. (ISBN 0-521-30774-0). New York, NY: Cambridge University Press. Roatsch, T., Kersten, E., Matz, K.-D., Scholten, F., & Porco, C. C. (2016).",
      "Cartography of the medium-sized saturnian satellites based on Cassini-ISS images.",
      "Paper presented at the Enceladus and the Icy Moons of Saturn Conference, Lunar and Planetary Institute, Boulder, CO. https://www.hou.usra.edu/meetings/enceladus2016/pdf/3032.pdf Schnek, P. (2016).",
      "Global color and cartographic mapping of Saturn’s midsize icy moons.",
      "Paper presented at the Enceladus and the Icy Moons of Saturn Conference, Lunar and Planetary Institute, Boulder, CO. https://www.hou.usra.edu/meetings/enceladus2016/pdf/3053.pdf"
    ]
  },
  "605": {
    "name": "Rhea",
    "file": "rhea.jpg",
    "group": "usgs",
    "title": "Rhea Cassini - Voyager Global Mosaic 417m",
    "page": "https://astrogeology.usgs.gov/search/map/rhea_cassini_voyager_global_mosaic_417m",
    "download": "https://planetarymaps.usgs.gov/mosaic/Rhea_Cassini_Voyager_mosaic_global_417m.tif",
    "credit": "Authors: T. Roatsch, E. Kersten, A. Hoffmeister, M. Wahlisch. Originators: NASA, JPL, Space Science Institute. Published by: USGS Astrogeology Science Center.",
    "terms": [
      "On its Astropedia page: access constraints: Public domain; use constraints: Please cite authors"
    ],
    "notes": [
      "Downsampled to at most 4096x2048 and re-centered so east longitude 0 is the middle column."
    ],
    "refs": [
      "Batson, R. (1984).",
      "Voyager 1 and 2 Atlas of Six Saturnian Satellites (NASA-SP-474). Washington, DC: National Aeronautics and Space Administration (NASA). https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/19840027171.pdf",
      "Greely, R., & Batson, R. (2007). Planetary Mapping. (ISBN 0-521-30774-0). New York, NY: Cambridge University Press. National Aeronautics and Space Agency (NASA) Jet Propulsion Laboratory (JPL) (2011). Photojournal: PIA12821: Map of Rhea - January 2011. https://photojournal.jpl.nasa.gov/catalog/PIA12821",
      "Roatsch, T., Kersten, E., Matz, K.-D., Scholten, F., & Porco, C. C. (2016).",
      "Cartography of the medium-sized saturnian satellites based on Cassini-ISS images.",
      "Paper presented at the Enceladus and the Icy Moons of Saturn Conference, Lunar and Planetary Institute, Boulder, CO. https://www.hou.usra.edu/meetings/enceladus2016/pdf/3032.pdf"
    ]
  },
  "606": {
    "name": "Titan",
    "file": "titan.jpg",
    "group": "usgs",
    "title": "Titan Cassini ISS Global Mosaic 4005m",
    "page": "https://astrogeology.usgs.gov/search/map/titan_cassini_iss_global_mosaic_4005m",
    "download": "https://planetarymaps.usgs.gov/mosaic/Titan_ISS_P19658_Mosaic_Global_4km.tif",
    "credit": "Authors: Cassini ISS Team. Originators: NASA/JPL-Caltech/SSI. Published by: USGS Astrogeology Science Center (2015-10-10).",
    "terms": [
      "On its Astropedia page: access constraints: None; use constraints: Please cite authors"
    ],
    "notes": [
      "Downsampled to at most 4096x2048 and re-centered so east longitude 0 is the middle column."
    ],
    "refs": [
      "Perry, J., McEwen, A., Fussner, S., Turtle, E., West, R., Porco, C., Knowles, B., Dawson, D., & Cassini ISS Team (2005).",
      "Processing ISS images of Titan's Surface.",
      "Paper presented at the 36th Lunar and Planetary Science Conference, Lunar and Planetary Institute, Houston, TX. https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/20050173947.pdf",
      "Porco, C., Baker, E., Barbara, J., Beurle, K., Brahic, A., Burns, J. A., Charnoz, S., et al. (2005). Imaging of Titan from the Cassini Spacecraft. Nature, 434, 159-168. https://doi.org/10.1038/nature03436",
      "Porco C. C., West, R. A., Squyres, S., McEwan, A., Thomas, P., Murray, C. D., Delgenio, A., et al. (2004). Cassini Imaging Science: Instrument Characteristics and Anticipated Scientific Investigations at Saturn. In Russell C.T. (Eds.),",
      "The Cassini-Huygens Mission (pp. 363-347). Dordrecht, Netherlands: Springer. https://doi.org/10.1007/1-4020-3874-7_6",
      "Roatsch, T., Kersten, E., Matz, K.-D., Scholten, F., & Porco, C. C. (2016).",
      "Cartography of the medium-sized saturnian satellites based on Cassini-ISS images.",
      "Paper presented at the Enceladus and the Icy Moons of Saturn Conference, Lunar and Planetary Institute, Boulder, CO. https://www.hou.usra.edu/meetings/enceladus2016/pdf/3032.pdf"
    ]
  },
  "608": {
    "name": "Iapetus",
    "file": "iapetus.jpg",
    "group": "usgs",
    "title": "Iapetus Cassini - Voyager Global Mosaic 803m",
    "page": "https://astrogeology.usgs.gov/search/map/iapetus_cassini_voyager_global_mosaic_803m",
    "download": "https://planetarymaps.usgs.gov/mosaic/Iapetus_Cassini_Voyager_mosaic_global_783m.tif",
    "credit": "Originators: Space Science Institute, Cassini Team, Jet Propulsion Laboratory. Published by: USGS Astrogeology Science Center.",
    "terms": [
      "On its Astropedia page: access constraints: Public domain; use constraints: Please cite authors"
    ],
    "notes": [
      "Downsampled to at most 4096x2048 and re-centered so east longitude 0 is the middle column."
    ],
    "refs": [
      "Batson, R. (1984).",
      "Voyager 1 and 2 Atlas of Six Saturnian Satellites (NASA-SP-474). Washington, DC: National Aeronautics and Space Administration (NASA). https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/19840027171.pdf",
      "Greely, R., & Batson, R. (2007). Planetary Mapping. (ISBN 0-521-30774-0). New York, NY: Cambridge University Press. National Aeronautics and Space Agency (NASA) Jet Propulsion Laboratory (JPL) (2008). PIA08406: Map of Iapetus - January 2008. https://photojournal.jpl.nasa.gov/catalog/PIA08406",
      "Porco C. C., West, R. A., Squyres, S., McEwan, A., Thomas, P., Murray, C. D., Delgenio, A., et al. (2004) Cassini Imaging Science: Instrument Characteristics and Anticipated Scientific Investigations at Saturn. In: Russell C.T. (eds) The Cassini-Huygens Mission. Springer, Dordrecht. https://doi.org/10.1007/1-4020-3874-7_6",
      "Roatsch, T., Kersten, E., Matz, K.-D., Scholten, F., & Porco, C. C. (2016).",
      "Cartography of the medium-sized saturnian satellites based on Cassini-ISS images.",
      "Paper presented at the Enceladus and the Icy Moons of Saturn Conference, Lunar and Planetary Institute, Boulder, CO. https://www.hou.usra.edu/meetings/enceladus2016/pdf/3032.pdf"
    ]
  },
  "801": {
    "name": "Triton",
    "file": "triton.jpg",
    "group": "usgs",
    "title": "Triton Voyager 2 Global Color Mosaic 600m",
    "page": "https://astrogeology.usgs.gov/search/map/triton_voyager_2_global_color_mosaic_600m",
    "download": "https://planetarymaps.usgs.gov/mosaic/Triton_Voyager2_ClrMosaic_GlobalFill_600m.tif",
    "credit": "Authors: Lunar and Planetary Institute. Originators: NASA, Jet Propulsion Laboratory, Dr. Paul Schenk. Published by: USGS Astrogeology Science Center (2014-08-21).",
    "terms": [
      "On its Astropedia page: access constraints: public domain; use constraints: Please cite authors"
    ],
    "notes": [
      "Downsampled to at most 4096x2048 and re-centered so east longitude 0 is the middle column.",
      "Voyager 2 imaged only part of Triton; the blurry and black areas are unmapped or low resolution."
    ],
    "refs": [
      "Abelson, P. H. (1989). Voyager 2 at Neptune and Triton.",
      "Science, 246 (4936), 1369. https://doi.org/10.1126/science.246.4936.1369 Batson, R. (1984).",
      "Voyager 1 and 2 Atlas of Six Saturnian Satellites (NASA-SP-474). Washington, DC: National Aeronautics and Space Administration (NASA). https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/19840027171.pdf",
      "Greely, R., & Batson, R. (2007). Planetary Mapping. (ISBN 0-521-30774-0). New York, NY: Cambridge University Press. National Aeronautics and Space Agency (NASA) Jet Propulsion Laboratory (JPL) (2014). Photojournal: PIA18668: Map of Triton. https://photojournal.jpl.nasa.gov/catalog/PIA18668",
      "Smith, B. A., Soderblom, L. A., Banfield, D., Barnet, C., Basilevsky, A. T., Beebe, R. F., Bollinger, K., et al. (1989). Voyager 2 at Neptune: Imaging science results.",
      "Science, 246 (4936), 1422-1449. https://doi.org/10.1126/science.246.4936.1422",
      "Stone, E. C., & Miner, E. D. (1989). The Voyager 2 encounter with the Neptunian System.",
      "Science, 246 (4936), 1417-1421. https://doi.org/10.1126/science.246.4936.1417"
    ]
  },
  "999": {
    "name": "Pluto",
    "file": "pluto.jpg",
    "group": "usgs",
    "title": "Pluto New Horizons LORRI - MVIC Global Mosaic 300m",
    "page": "https://astrogeology.usgs.gov/search/map/pluto_new_horizons_lorri_mvic_global_mosaic_300m",
    "download": "https://planetarymaps.usgs.gov/mosaic/Pluto_NewHorizons_Global_Mosaic_300m_Jul2017_8bit.tif",
    "credit": "Authors: New Horizons Team. Originators: NASA, Johns Hopkins University Applied Physics Laboratory, Southwest Research Institute, Lunar and Planetary Institute. Published by: USGS Astrogeology Science Center (2017-07-14).",
    "terms": [
      "On its Astropedia page: access constraints: None; use constraints: Please cite authors"
    ],
    "notes": [
      "Downsampled to at most 4096x2048 and re-centered so east longitude 0 is the middle column.",
      "Black areas are where the spacecraft never imaged the surface."
    ],
    "refs": [
      "Moore, J. M., McKinnon, W. B., Spencer, J. R., Howard, A. D., Schenk, P. M., Beyer, R. A., New Horizons Science Team, et al. (2016). The Geology of Pluto and Charon Through the Eyes of New Horizons.",
      "Science, 351 (6279), 284-1293. https://doi.org/10.1126/science.aad7055",
      "Schenk, P. M., Beyer, R. A., McKinnon, W. B., Moore, J. M., Spencer, J. R., White, O. L., New Horizons Geology and Geophysics Investigation Team, et al. (2018). Basin, Fractures and Volcanoes: Global Cartography and Topography of Pluto from New Horizons. Icarus, 314, 400-433. https://doi.org/10.1016/j.icarus.2018.06.008"
    ]
  },
  "901": {
    "name": "Charon",
    "file": "charon.jpg",
    "group": "usgs",
    "title": "Charon New Horizons LORRI MVIC Global Mosaic 300m",
    "page": "https://astrogeology.usgs.gov/search/map/charon_new_horizons_lorri_mvic_global_mosaic_300m",
    "download": "https://planetarymaps.usgs.gov/mosaic/Charon_NewHorizons_Global_Mosaic_300m_Jul2017_8bit.tif",
    "credit": "Authors: New Horizons Team. Originators: NASA, Johns Hopkins University Applied Physics Laboratory, Southwest Research Institute, Lunar and Planetary Institute. Published by: USGS Astrogeology Science Center (2017-07-14).",
    "terms": [
      "On its Astropedia page: access constraints: None; use constraints: Please cite authors"
    ],
    "notes": [
      "Downsampled to at most 4096x2048 and re-centered so east longitude 0 is the middle column.",
      "Black areas are where the spacecraft never imaged the surface."
    ],
    "refs": [
      "Moore, J. M., McKinnon, W. B., Spencer, J. R., Howard, A. D., Schenk, P. M., Beyer, R. A., Nimmo, F., et al. (2016). The Geology of Pluto and Charon Through the Eyes of New Horizons.",
      "Science, 351 (6279), 1284-1293. https://10.1126/science.aad7055",
      "Schenk, P., Beyer, R. A., McKinnon, W. B., Moore, J. M., Spencer, J. R., White, O. L., New Horizons Geology and Geophysics Investigation Team, et al. (2018). Breaking Up is Hard to Do: Global Cartography and Topography of Charon from New Horizons. Icarus, 315, 124-145. https://doi.org/10.1016/j.icarus.2018.06.010"
    ]
  }
};

/** Short reuse-terms paragraphs, shown once per group present on a page. */
export const CREDIT_GROUPS = {
  nasa: {
    label: 'NASA images',
    text: 'NASA\'s Images and Media Usage Guidelines say NASA content \u2013 including media "used in the rendition of 3-dimensional models, such as texture maps" \u2013 "generally are not subject to copyright in the United States", may be used for educational or informational purposes, and that "NASA should be acknowledged as the source of the material."',
    url: 'https://www.nasa.gov/nasa-brand-center/images-and-media/',
  },
  usgs: {
    label: 'USGS Astropedia maps',
    text: 'Each map\'s access and use constraints are quoted above from its Astropedia page. USGS\'s published policy says USGS-authored information is in the public domain and asks for credit (for example "courtesy of the U.S. Geological Survey"); where a map names other authors, they are credited above. Astropedia does not define "None" in those fields.',
    url: 'https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits',
  },
  jonsson: {
    label: 'Bj\u00f6rn J\u00f3nsson\'s maps',
    text: 'His site says: "The planetary maps on these pages are publicly available. You do not need a special permission to use them but if you do then please mention their origin in your work, e.g. \u2018created by Bj\u00f6rn J\u00f3nsson\u2019 or something equivalent."',
    url: 'https://bjj.mmedia.is/acknow.html',
  },
};

export const FULL_CREDITS_URL = 'https://github.com/stevenstetzler/orbit-viewer/blob/main/textures/CREDITS.md';
