// Stored ZIP entries for small banks of ASCII-named PCM files.
export function zip(files: [string, Uint8Array][]) {
  const local: BlobPart[] = [], directory: BlobPart[] = [];
  let offset = 0, size = 0;
  for (const [name, data] of files) {
    const filename = new TextEncoder().encode(name);
    let crc = -1;
    for (const byte of data) {
      crc ^= byte;
      for (let i=0;i<8;i++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
    }
    const header = new DataView(new ArrayBuffer(30));
    header.setUint32(0,0x04034b50,true);
    header.setUint16(4,20,true);
    header.setUint16(12,33,true);
    header.setUint32(14,~crc,true);
    header.setUint32(18,data.length,true);
    header.setUint32(22,data.length,true);
    header.setUint16(26,filename.length,true);
    local.push(header.buffer,filename,data.slice());
    const entry = new DataView(new ArrayBuffer(46));
    entry.setUint32(0,0x02014b50,true);
    entry.setUint16(4,20,true);
    new Uint8Array(entry.buffer,6,26).set(new Uint8Array(header.buffer,4));
    entry.setUint32(42,offset,true);
    directory.push(entry.buffer,filename);
    offset += 30 + filename.length + data.length;
    size += 46 + filename.length;
  }
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0,0x06054b50,true);
  end.setUint16(8,files.length,true);
  end.setUint16(10,files.length,true);
  end.setUint32(12,size,true);
  end.setUint32(16,offset,true);
  return new Blob([...local,...directory,end.buffer],{type:"application/zip"});
}
