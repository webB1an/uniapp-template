// directives/index.ts
import type { App, Directive } from "vue";

const directives: Record<string, Directive> = {};

export function setupDirective(app: App<Element>) {
  for (const [name, directive] of Object.entries(directives)) {
    app.directive(name, directive);
  }
}
