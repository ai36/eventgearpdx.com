/** Reads the pixel size from a JPEG header; null if the data is not a JPEG. */
export const getJpegSize = (data: Buffer) => {
  if (data.length < 4 || data.readUInt16BE(0) !== 0xffd8) return null;

  let offset = 2;
  while (offset + 9 <= data.length && data[offset] === 0xff) {
    const marker = data[offset + 1];
    // SOF0–SOF15 hold the size; C4, C8 and CC share the range but are not SOF.
    if (
      marker >= 0xc0 &&
      marker <= 0xcf &&
      ![0xc4, 0xc8, 0xcc].includes(marker)
    ) {
      return {
        width: data.readUInt16BE(offset + 7),
        height: data.readUInt16BE(offset + 5),
      };
    }
    offset += 2 + data.readUInt16BE(offset + 2);
  }
  return null;
};
