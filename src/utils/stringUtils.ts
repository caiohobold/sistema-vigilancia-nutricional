export const formatCnpj = (value: string) => {
  if (!value) return "";

  value = value.replace(/\D/g, "");

  value = value.slice(0, 14);

  value = value
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");

  return value;
}
