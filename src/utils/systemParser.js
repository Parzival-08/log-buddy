export function parseSystemInfo(content) {

  const lines =
    content.split(/\r?\n/);

  const data = {};

  for (const line of lines) {

    const parts =
      line.split(":");

    if (parts.length < 2) {
      continue;
    }

    const key =
      parts[0].trim();

    const value =
      parts
        .slice(1)
        .join(":")
        .trim();

    data[key] = value;

  }

  return {

    hostname:
      data["Host Name"] ||
      "Not Found",

    osName:
      data["OS Name"] ||
      "Not Found",

    osVersion:
      data["OS Version"] ||
      "Not Found",

    manufacturer:
      data["System Manufacturer"] ||
      "Not Found",

    model:
      data["System Model"] ||
      "Not Found",

    biosVersion:
      data["BIOS Version"] ||
      "Not Found",

    systemType:
      data["System Type"] ||
      "Not Found",

    availableMemory:
      data["Available Physical Memory"] ||
      "Not Found",

    domain:
      data["Domain"] ||
      "Not Found"

  };

}