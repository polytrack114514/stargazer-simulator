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
  }
};
