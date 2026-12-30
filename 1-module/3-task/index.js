function ucFirst(str) {
  if (str.length == 0) {
    return str;
  }
  let first = str[0].toUpperCase();
  return first + str.slice(1);
}
