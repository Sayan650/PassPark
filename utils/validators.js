export function validatePhone(phone) {
  return /^[6-9]\d{9}$/.test(phone);
}

export function validateVehicleNumber(number) {
  const cleaned = number.replace(/\s/g, '');
  return /^[A-Z]{2}\d{2}[A-Z]{1,2}\d{4}$/.test(cleaned);
}

export function validateName(name) {
  return name && name.trim().length >= 2;
}
