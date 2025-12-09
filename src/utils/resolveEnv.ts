export const resolveEnvVars = (
  value: string,
  vars: Record<string, string> | undefined
) => {
  if (!vars) return value;
  return value.replace(/{{(.*?)}}/g, (_, key) => vars[key.trim()] || "");
};
