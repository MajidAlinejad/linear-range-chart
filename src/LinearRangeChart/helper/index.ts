//seprate any string or number
export const seprate = (
  input: any,
  seprator: string = ",",
  scale: number = 3
): string => {
  const regex = `(\\d)(?=(\\d{${scale}})+(?!\\d))`;
  var rege = new RegExp(regex, "g");
  return input ? String(input).replace(rege, `$1${seprator}`) : String(input);
};
