export const digitsOnly = (phone: string): string => {
  return phone.replace(/\D/g, "");
};