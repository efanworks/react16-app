declare module "@efanworks/dep-app" {
  export default function depApp(): string;
}

declare module "*.css" {
  const content: { [className: string]: string };
  export default content;
}
