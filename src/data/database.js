const database = [

  {
    vendor: "Sophos",
    category: "EDR/XDR",
    patterns: [
      "sophos",
      "sophosed",
      "savonaccess",
      "sld",
      "soidriver"
    ]
  },

  {
    vendor: "Microsoft Defender",
    category: "Antivirus",
    patterns: [
      "wdfilter",
      "mpfilter",
      "wddevflt"
    ]
  },

  {
    vendor: "CrowdStrike",
    category: "EDR/XDR",
    patterns: [
      "crowdstrike",
      "csagent"
    ]
  },

  {
    vendor: "SentinelOne",
    category: "EDR/XDR",
    patterns: [
      "sentinel",
      "sentinelmonitor",
      "s1"
    ]
  },

  {
    vendor: "Carbon Black",
    category: "EDR/XDR",
    patterns: [
      "carbonblackk",
      "cbfilter",
      "cbprocess",
      "cbregistry"
    ]
  },

  {
    vendor: "Cylance",
    category: "EDR/XDR",
    patterns: [
      "cyprotectdrv",
      "cyoptics"
    ]
  },

  {
    vendor: "Palo Alto Cortex",
    category: "EDR/XDR",
    patterns: [
      "tedrdrv",
      "cyvrfsfd"
    ]
  },

  {
    vendor: "Trend Micro",
    category: "Antivirus",
    patterns: [
      "tmkmsnsr",
      "tmpreflt",
      "fileflt",
      "tmevtmgr"
    ]
  },

  {
    vendor: "McAfee",
    category: "Antivirus",
    patterns: [
      "epdrv",
      "mfencoas",
      "mfehidk",
      "mfesec",
      "mfeaskm"
    ]
  },

  {
    vendor: "Symantec",
    category: "Antivirus",
    patterns: [
      "srtsp",
      "symevent",
      "symevnt",
      "eectrl"
    ]
  },

  {
    vendor: "Bitdefender",
    category: "Antivirus",
    patterns: [
      "hbflt",
      "vlflt",
      "bdsvm",
      "bddevflt",
      "edrsensor"
    ]
  },

  {
    vendor: "ESET",
    category: "Antivirus",
    patterns: [
      "eamonm",
      "ehdrv",
      "edevmon",
      "edevmonm"
    ]
  },

  {
    vendor: "Kaspersky",
    category: "Antivirus",
    patterns: [
      "klifks",
      "klifaa",
      "klifsm",
      "klam",
      "klfdefsf",
      "klboot"
    ]
  },

  {
    vendor: "Malwarebytes",
    category: "Antivirus",
    patterns: [
      "mbam",
      "mbamwatchdog",
      "mbamshuriken",
      "monitoring",
      "flightrecorder"
    ]
  },

  {
    vendor: "Forcepoint",
    category: "DLP",
    patterns: [
      "fpepflt",
      "bgprotect"
    ]
  },

  {
    vendor: "Digital Guardian",
    category: "DLP",
    patterns: [
      "dgminflt",
      "dgdmk"
    ]
  },

  {
    vendor: "Netskope",
    category: "Network Filtering",
    patterns: [
      "stadrv6x64",
      "stadrv6x32"
    ]
  },

  {
    vendor: "Zscaler",
    category: "Network Filtering",
    patterns: [
      "zdpinfrastructure"
    ]
  },

  {
    vendor: "Cisco Secure Endpoint",
    category: "EDR/XDR",
    patterns: [
      "csaam",
      "csaav"
    ]
  },

  {
    vendor: "Tanium",
    category: "EDR/XDR",
    patterns: [
      "taniumrecorderdrv"
    ]
  },

  {
    vendor: "Check Point",
    category: "Security",
    patterns: [
      "epregflt",
      "epklib",
      "cphsmon",
      "cpepmon"
    ]
  },

  {
    vendor: "Cybereason",
    category: "EDR/XDR",
    patterns: [
      "cybereason",
      "crysensor",
      "crydriver"
    ]
  }

];

export default database;