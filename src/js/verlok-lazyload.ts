
import LazyLoad from "vanilla-lazyload";

const lazyLoadInstance = new LazyLoad({
  elements_selector: ".lazy",
  threshold: 300,
});

lazyLoadInstance.update();