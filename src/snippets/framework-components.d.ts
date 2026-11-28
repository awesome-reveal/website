// The site has no Vue or Svelte integration. These declarations type the .vue and .svelte imports of .astro snippets.
// Keep the component snippets off the imported paths. Otherwise `astro check` reads them and fails.
declare module "*.vue" {
  const component: (props: Record<string, unknown>) => unknown;
  export default component;
}

declare module "*.svelte" {
  const component: (props: Record<string, unknown>) => unknown;
  export default component;
}
