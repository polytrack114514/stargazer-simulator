// 常用深空目标的内置实拍图；按需从同源静态目录读取，避免外部接口或跨域代理失败。
export interface BundledDeepSkyImage {
  file: string;
  pageUrl: string;
  title: string;
  credit: string;
}

export const BUNDLED_DEEP_SKY_IMAGES: Record<string, BundledDeepSkyImage> = {
  "m31": {
    "file": "./deep-sky/m31.jpg",
    "pageUrl": "https://images.nasa.gov/details/PIA04921",
    "title": "Andromeda Galaxy",
    "credit": "JPL"
  },
  "m42": {
    "file": "./deep-sky/m42.jpg",
    "pageUrl": "https://images.nasa.gov/details/PIA04227",
    "title": "Orion Nebula and Bow Shock",
    "credit": "JPL"
  },
  "m45": {
    "file": "./deep-sky/m45.jpg",
    "pageUrl": "https://images.nasa.gov/details/PIA09262",
    "title": "Pink Pleiades",
    "credit": "JPL"
  },
  "m57": {
    "file": "./deep-sky/m57.jpg",
    "pageUrl": "https://images.nasa.gov/details/GSFC_20171208_Archive_e001464",
    "title": "Hubble reveals the Ring Nebula’s true shape",
    "credit": "GSFC"
  },
  "m51": {
    "file": "./deep-sky/m51.jpg",
    "pageUrl": "https://images.nasa.gov/details/PIA04230",
    "title": "Whirlpool Galaxy",
    "credit": "JPL"
  },
  "m44": {
    "file": "./deep-sky/m44.jpg",
    "pageUrl": "https://images.nasa.gov/details/PIA15801",
    "title": "Bees in the Beehive",
    "credit": "JPL"
  },
  "m8": {
    "file": "./deep-sky/m8.jpg",
    "pageUrl": "https://images.nasa.gov/details/GSFC_20171208_Archive_e001955",
    "title": "Hubble reveals heart of Lagoon Nebula",
    "credit": "GSFC"
  },
  "m16": {
    "file": "./deep-sky/m16.jpg",
    "pageUrl": "https://images.nasa.gov/details/PIA25433",
    "title": "The Eagle Nebula Observed by WISE",
    "credit": "JPL"
  },
  "m17": {
    "file": "./deep-sky/m17.jpg",
    "pageUrl": "https://images.nasa.gov/details/PIA24577",
    "title": "Four Famous Nebulae",
    "credit": "MSFC"
  },
  "m11": {
    "file": "./deep-sky/m11.jpg",
    "pageUrl": "https://images.nasa.gov/details/PIA07878",
    "title": "Wild Duck Cluster",
    "credit": "JPL"
  },
  "m27": {
    "file": "./deep-sky/m27.jpg",
    "pageUrl": "https://images.nasa.gov/details/PIA04249",
    "title": "Close-up of M27, the Dumbbell Nebula",
    "credit": "JPL"
  },
  "m2": {
    "file": "./deep-sky/m2.jpg",
    "pageUrl": "https://images.nasa.gov/details/PIA04926",
    "title": "Globular Cluster Messier 2 in Aquarius",
    "credit": "JPL"
  },
  "m6": {
    "file": "./deep-sky/m6.jpg",
    "pageUrl": "https://images.nasa.gov/details/PIA23121",
    "title": "Space Butterfly",
    "credit": "KSC"
  },
  "m82": {
    "file": "./deep-sky/m82.jpg",
    "pageUrl": "https://images.nasa.gov/details/PIA18841",
    "title": "NuSTAR Finds a Pulse in Cigar Galaxy",
    "credit": "JPL"
  },
  "m104": {
    "file": "./deep-sky/m104.jpg",
    "pageUrl": "https://images.nasa.gov/details/PIA15426",
    "title": "The Sombrero Galaxy Split Personality",
    "credit": "JPL"
  },
  "m33": {
    "file": "./deep-sky/m33.jpg",
    "pageUrl": "https://images.nasa.gov/details/PIA25165",
    "title": "Triangulum Galaxy Imaged by Herschel, Planck, IRAS, COBE",
    "credit": "JPL"
  },
  "m1": {
    "file": "./deep-sky/m1.jpg",
    "pageUrl": "https://images.nasa.gov/details/PIA03606",
    "title": "Most Detailed Image of the Crab Nebula",
    "credit": "JPL"
  },
  "m101": {
    "file": "./deep-sky/m101.jpg",
    "pageUrl": "https://images.nasa.gov/details/PIA14403",
    "title": "M 101: The Pinwheel Galaxy",
    "credit": "JPL"
  },
  "m63": {
    "file": "./deep-sky/m63.jpg",
    "pageUrl": "https://images.nasa.gov/details/PIA13900",
    "title": "Spitzer Sunflower Galaxy",
    "credit": "JPL"
  },
  "m87": {
    "file": "./deep-sky/m87.jpg",
    "pageUrl": "https://images.nasa.gov/details/PIA23122",
    "title": "Spitzer Captures Messier 87",
    "credit": "JPL"
  },
  "m3": {
    "file": "./deep-sky/m3.jpg",
    "pageUrl": "https://www.spacetelescope.org/images/potw1914a/",
    "title": "Blue rejuvenation",
    "credit": "ESA/Hubble & NASA, G. Piotto et al."
  },
  "m7": {
    "file": "./deep-sky/m7.jpg",
    "pageUrl": "https://www.eso.org/public/images/eso1406a/",
    "title": "The star cluster Messier 7",
    "credit": "ESO"
  },
  "m10": {
    "file": "./deep-sky/m10.jpg",
    "pageUrl": "https://science.nasa.gov/missions/hubble/hubble-views-the-globular-cluster-m10/",
    "title": "Hubble Views the Globular Cluster M10",
    "credit": "ESA/Hubble & NASA"
  },
  "m13": {
    "file": "./deep-sky/m13.jpg",
    "pageUrl": "https://www.spacetelescope.org/images/potw1011a/",
    "title": "The crowded heart of the Hercules globular cluster",
    "credit": "ESA/Hubble and NASA"
  },
  "m15": {
    "file": "./deep-sky/m15.jpg",
    "pageUrl": "https://esahubble.org/images/heic1321a/",
    "title": "New Hubble image of star cluster Messier 15",
    "credit": "NASA, ESA"
  },
  "m20": {
    "file": "./deep-sky/m20.jpg",
    "pageUrl": "https://images.nasa.gov/details/PIA17834",
    "title": "Storm of Stars in the Trifid Nebula",
    "credit": "JPL"
  },
  "m22": {
    "file": "./deep-sky/m22.jpg",
    "pageUrl": "https://www.spacetelescope.org/images/potw1514a/",
    "title": "The crammed centre of Messier 22",
    "credit": "ESA/Hubble & NASA"
  },
  "m35": {
    "file": "./deep-sky/m35.jpg",
    "pageUrl": "https://www.eso.org/public/images/b10/",
    "title": "Messier 35 – A cluster of stars",
    "credit": "ESO/S. Brunier"
  },
  "m78": {
    "file": "./deep-sky/m78.jpg",
    "pageUrl": "https://www.eso.org/public/images/eso1105a/",
    "title": "Messier 78: a reflection nebula in Orion",
    "credit": "ESO/Igor Chekalin"
  },
  "m81": {
    "file": "./deep-sky/m81.jpg",
    "pageUrl": "https://images.nasa.gov/details/PIA09579",
    "title": "M81 Galaxy is Pretty in Pink",
    "credit": "JPL"
  },
  "m92": {
    "file": "./deep-sky/m92.jpg",
    "pageUrl": "https://esahubble.org/images/potw1449a/",
    "title": "All that glitters",
    "credit": "ESA/Hubble & NASA; Acknowledgement: Gilles Chapdelaine"
  },
  "m4": { "file": "./deep-sky/m4.jpg", "pageUrl": "https://www.eso.org/public/images/eso1235a/", "title": "The globular star cluster Messier 4", "credit": "ESO; Acknowledgement: ESO Imaging Survey" },
  "m5": { "file": "./deep-sky/m5.jpg", "pageUrl": "https://esahubble.org/images/potw1416a/", "title": "Cosmic fairy lights", "credit": "ESA/Hubble & NASA" },
  "m12": { "file": "./deep-sky/m12.jpg", "pageUrl": "https://esahubble.org/images/potw1113a/", "title": "Cluster’s deceptive serenity hides violent past", "credit": "ESA/Hubble & NASA" },
  "m23": { "file": "./deep-sky/m23.jpg", "pageUrl": "https://ipac.caltech.edu/2mass/gallery/messiercat.html", "title": "2MASS Atlas: Messier 23", "credit": "2MASS (University of Massachusetts and IPAC/Caltech, funded by NASA and NSF)" },
  "m25": { "file": "./deep-sky/m25.jpg", "pageUrl": "https://ipac.caltech.edu/2mass/gallery/messiercat.html", "title": "2MASS Atlas: Messier 25", "credit": "2MASS (University of Massachusetts and IPAC/Caltech, funded by NASA and NSF)" },
  "m34": { "file": "./deep-sky/m34.jpg", "pageUrl": "https://ipac.caltech.edu/2mass/gallery/messiercat.html", "title": "2MASS Atlas: Messier 34", "credit": "2MASS (University of Massachusetts and IPAC/Caltech, funded by NASA and NSF)" },
  "m39": { "file": "./deep-sky/m39.jpg", "pageUrl": "https://ipac.caltech.edu/2mass/gallery/messiercat.html", "title": "2MASS Atlas: Messier 39", "credit": "2MASS (University of Massachusetts and IPAC/Caltech, funded by NASA and NSF)" },
  "m46": { "file": "./deep-sky/m46.jpg", "pageUrl": "https://ipac.caltech.edu/2mass/gallery/messiercat.html", "title": "2MASS Atlas: Messier 46", "credit": "2MASS (University of Massachusetts and IPAC/Caltech, funded by NASA and NSF)" },
  "m47": { "file": "./deep-sky/m47.jpg", "pageUrl": "https://www.eso.org/public/images/eso1441a/", "title": "The star cluster Messier 47", "credit": "ESO" },
  "m55": { "file": "./deep-sky/m55.jpg", "pageUrl": "https://ipac.caltech.edu/2mass/gallery/messiercat.html", "title": "2MASS Atlas: Messier 55", "credit": "2MASS (University of Massachusetts and IPAC/Caltech, funded by NASA and NSF)" },
  "m56": { "file": "./deep-sky/m56.jpg", "pageUrl": "https://ipac.caltech.edu/2mass/gallery/messiercat.html", "title": "2MASS Atlas: Messier 56", "credit": "2MASS (University of Massachusetts and IPAC/Caltech, funded by NASA and NSF)" },
  "m71": { "file": "./deep-sky/m71.jpg", "pageUrl": "https://ipac.caltech.edu/2mass/gallery/messiercat.html", "title": "2MASS Atlas: Messier 71", "credit": "2MASS (University of Massachusetts and IPAC/Caltech, funded by NASA and NSF)" },
  "m76": { "file": "./deep-sky/m76.jpg", "pageUrl": "https://esahubble.org/images/heic2408a/", "title": "Little Dumbbell Nebula (M76)", "credit": "NASA, ESA, STScI, A. Pagan (STScI)" },
  "m97": { "file": "./deep-sky/m97.jpg", "pageUrl": "https://ipac.caltech.edu/2mass/gallery/messiercat.html", "title": "2MASS Atlas: Messier 97", "credit": "2MASS (University of Massachusetts and IPAC/Caltech, funded by NASA and NSF)" },
  "m103": { "file": "./deep-sky/m103.jpg", "pageUrl": "https://ipac.caltech.edu/2mass/gallery/messiercat.html", "title": "2MASS Atlas: Messier 103", "credit": "2MASS (University of Massachusetts and IPAC/Caltech, funded by NASA and NSF)" },
  "ngc253": { "file": "./deep-sky/ngc253.jpg", "pageUrl": "https://images.nasa.gov/details/PIA17256", "title": "The Barred Sculptor Galaxy", "credit": "NASA/JPL-Caltech" },
  "ngc5128": { "file": "./deep-sky/ngc5128.jpg", "pageUrl": "https://images.nasa.gov/details/PIA04624", "title": "Galaxy Centaurus A", "credit": "NASA/JPL-Caltech" },
  "ngc4565": { "file": "./deep-sky/ngc4565.jpg", "pageUrl": "https://images.nasa.gov/details/GSFC_20171208_Archive_e001014", "title": "Hubble Sees a Silver Needle in the Sky", "credit": "NASA, ESA, Hubble Heritage Team" },
  "ngc6946": { "file": "./deep-sky/ngc6946.jpg", "pageUrl": "https://images.nasa.gov/details/GSFC_20171208_Archive_e000278", "title": "Hubble Reveals Stellar Fireworks in Skyrocket Galaxy", "credit": "NASA, ESA, Hubble Heritage Team" },
  "ngc7000": { "file": "./deep-sky/ngc7000.jpg", "pageUrl": "https://images.nasa.gov/details/PIA13843", "title": "The Case of the Disappearing Continent", "credit": "NASA/JPL-Caltech" },
  "ngc1499": { "file": "./deep-sky/ngc1499.jpg", "pageUrl": "https://images.nasa.gov/details/PIA13108", "title": "Menkhib and the California Nebula", "credit": "NASA/JPL-Caltech" },
  "ic1396": { "file": "./deep-sky/ic1396.jpg", "pageUrl": "https://images.nasa.gov/details/PIA14103", "title": "Blowin in the Stellar Wind", "credit": "NASA/JPL-Caltech" },
  "ic1805": { "file": "./deep-sky/ic1805.jpg", "pageUrl": "https://images.nasa.gov/details/PIA13112", "title": "Heart and Soul", "credit": "NASA/JPL-Caltech" },
  "ic434": { "file": "./deep-sky/ic434.jpg", "pageUrl": "https://images.nasa.gov/details/PIA04215", "title": "Horsehead Nebula", "credit": "NASA/JPL-Caltech" },
  "ngc3372": { "file": "./deep-sky/ngc3372.jpg", "pageUrl": "https://images.nasa.gov/details/carina_nebula", "title": "Cosmic Cliffs in the Carina Nebula", "credit": "NASA, ESA, CSA, STScI" },
  "ngc2070": { "file": "./deep-sky/ngc2070.jpg", "pageUrl": "https://images.nasa.gov/details/PIA05062", "title": "The Tarantula Nebula", "credit": "NASA/JPL-Caltech" },
  "ngc6960": { "file": "./deep-sky/ngc6960.jpg", "pageUrl": "https://esahubble.org/images/heic1520a/", "title": "Revisiting the Veil Nebula", "credit": "NASA, ESA, Hubble Heritage Team" },
  "ngc869": { "file": "./deep-sky/ngc869.jpg", "pageUrl": "https://esahubble.org/images/potw1403a/", "title": "Seeing double", "credit": "ESA/Hubble & NASA" },
  "ngc884": { "file": "./deep-sky/ngc884.jpg", "pageUrl": "https://esahubble.org/images/potw1403a/", "title": "Seeing double", "credit": "ESA/Hubble & NASA" },
  "ngc5139": { "file": "./deep-sky/ngc5139.jpg", "pageUrl": "https://esahubble.org/images/heic2409a/", "title": "Omega Centauri", "credit": "ESA/Hubble & NASA, M. Häberle (MPIA)" },
  "ngc104": { "file": "./deep-sky/ngc104.jpg", "pageUrl": "https://esahubble.org/images/heic1510a/", "title": "Globular cluster 47 Tucanae", "credit": "NASA, ESA, Hubble Heritage (STScI/AURA)-ESA/Hubble Collaboration; J. Mack (STScI), G. Piotto (University of Padova)" },
  "ngc7293": { "file": "./deep-sky/ngc7293.jpg", "pageUrl": "https://esahubble.org/images/opo0432d/", "title": "A new view of the Helix Nebula", "credit": "NASA, ESA, C.R. O'Dell (Vanderbilt University), M. Meixner, P. McCullough, G. Bacon (STScI)" },
  "ngc7009": { "file": "./deep-sky/ngc7009.jpg", "pageUrl": "https://esahubble.org/images/opo9738g/", "title": "A View of NGC 7009", "credit": "NASA, ESA, Hubble Heritage Team" },
  "ngc891": { "file": "./deep-sky/ngc891.jpg", "pageUrl": "https://esahubble.org/images/opo9910d/", "title": "Hubble's Infrared Galaxy Gallery: A View of NGC 891", "credit": "Torsten Boeker (STScI) and NASA/ESA" },
  "ngc7331": { "file": "./deep-sky/ngc7331.jpg", "pageUrl": "https://esahubble.org/images/potw1805a/", "title": "Twins with differences", "credit": "ESA/Hubble & NASA" },
  "ngc2403": { "file": "./deep-sky/ngc2403.jpg", "pageUrl": "https://esahubble.org/images/opo0423a/", "title": "A bright supernova in the nearby galaxy NGC 2403", "credit": "NASA, ESA, and The Hubble Heritage Team (STScI/AURA)" },
  "ngc3628": { "file": "./deep-sky/ngc3628.jpg", "pageUrl": "https://www.eso.org/public/images/potw1026a/", "title": "The oddest member of the Leo Triplet", "credit": "ESO" },
  "ngc3115": { "file": "./deep-sky/ngc3115.jpg", "pageUrl": "https://archive.stsci.edu/dss/", "title": "Digitized Sky Survey 2: NGC 3115", "credit": "Digitized Sky Survey 2 / STScI" },
  "lmc": { "file": "./deep-sky/lmc.jpg", "pageUrl": "https://www.eso.org/public/images/eso1914a/", "title": "The Large Magellanic Cloud revealed by VISTA", "credit": "ESO/VISTA VMC" },
  "ngc6888": { "file": "./deep-sky/ngc6888.jpg", "pageUrl": "https://noirlab.edu/public/images/noao-04494/", "title": "Crescent, NGC 6888", "credit": "NOIRLab/NSF/AURA" },
  "ngc7789": { "file": "./deep-sky/ngc7789.jpg", "pageUrl": "https://archive.stsci.edu/dss/", "title": "Digitized Sky Survey 2: NGC 7789", "credit": "Digitized Sky Survey 2 / STScI" },
  "ngc752": { "file": "./deep-sky/ngc752.jpg", "pageUrl": "https://archive.stsci.edu/dss/", "title": "Digitized Sky Survey 2: NGC 752", "credit": "Digitized Sky Survey 2 / STScI" },
  "ngc6633": { "file": "./deep-sky/ngc6633.jpg", "pageUrl": "https://archive.stsci.edu/dss/", "title": "Digitized Sky Survey 2: NGC 6633", "credit": "Digitized Sky Survey 2 / STScI" },
  "ic2602": { "file": "./deep-sky/ic2602.jpg", "pageUrl": "https://archive.stsci.edu/dss/", "title": "Digitized Sky Survey 2: IC 2602", "credit": "Digitized Sky Survey 2 / STScI" },
  "ngc2392": { "file": "./deep-sky/ngc2392.jpg", "pageUrl": "https://esahubble.org/images/heic9910a/", "title": "NGC 2392", "credit": "NASA/ESA Hubble Space Telescope" },
  "ngc6543": { "file": "./deep-sky/ngc6543.jpg", "pageUrl": "https://esahubble.org/images/opo9501c/", "title": "The Cat's Eye Nebula", "credit": "J.P. Harrington and K.J. Borkowski (University of Maryland), and NASA/ESA" },
  "ngc7662": { "file": "./deep-sky/ngc7662.jpg", "pageUrl": "https://esahubble.org/images/opo9738c20/", "title": "NGC 7662", "credit": "NASA/ESA Hubble Space Telescope" }
};
