export const routes = {
  home: "/" as const,
  login: "/login" as const,
  dashboard: "/dashboard" as const,
};

export type AppRoute = keyof typeof routes;
export default routes;