export default function uuid() {
  const tempUrl = URL.createObjectURL(new Blob());
  const id = tempUrl.toString();
  URL.revokeObjectURL(tempUrl); // 释放这个url
  return id.substring(id.lastIndexOf('/') + 1);
}
