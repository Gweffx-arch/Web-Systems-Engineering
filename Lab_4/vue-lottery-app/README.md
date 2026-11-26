# vue-lottery-app (Feature-Sliced Design)

## FSD Layers Dependency Diagram

```mermaid
graph TD
    app[app] --> pages[pages]
    pages --> widgets[widgets]
    widgets --> features[features]
    features --> entities[entities]
    entities --> shared[shared]
```
