window.__ModuleLoader__.load({id:'dsh-codex-model-selector',factory:(require)=>{var module={exports:{}};var exports=module.exports;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client.ts
var client_exports = {};
__export(client_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(client_exports);

// src/model-picker-service.tsx
var import_react3 = require("react");
var import_dsh_client_store2 = require("@deepseek-ai/dsh-client-store");

// src/SettingsModelPicker.tsx
var import_react2 = require("react");
var import_dsh_client_store = require("@deepseek-ai/dsh-client-store");

// src/ModelSelect.tsx
var import_react = require("react");
var import_react_dom = require("react-dom");

// node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
function r(e) {
  var t, f, n = "";
  if ("string" == typeof e || "number" == typeof e) n += e;
  else if ("object" == typeof e) if (Array.isArray(e)) {
    var o = e.length;
    for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
  } else for (f in e) e[f] && (n && (n += " "), n += f);
  return n;
}
function clsx() {
  for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
  return n;
}
var clsx_default = clsx;

// node_modules/.pnpm/@floating-ui+utils@0.2.12/node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
var min = Math.min;
var max = Math.max;
var round = Math.round;
var floor = Math.floor;
var createCoords = (v) => ({
  x: v,
  y: v
});
function clamp(start, value, end) {
  return max(start, min(value, end));
}
function evaluate(value, param) {
  return typeof value === "function" ? value(param) : value;
}
function getSide(placement) {
  return placement.split("-")[0];
}
function getAlignment(placement) {
  return placement.split("-")[1];
}
function getOppositeAxis(axis) {
  return axis === "x" ? "y" : "x";
}
function getAxisLength(axis) {
  return axis === "y" ? "height" : "width";
}
function getSideAxis(placement) {
  const firstChar = placement[0];
  return firstChar === "t" || firstChar === "b" ? "y" : "x";
}
function getAlignmentAxis(placement) {
  return getOppositeAxis(getSideAxis(placement));
}
function expandPaddingObject(padding) {
  var _padding$top, _padding$right, _padding$bottom, _padding$left;
  return {
    top: (_padding$top = padding.top) != null ? _padding$top : 0,
    right: (_padding$right = padding.right) != null ? _padding$right : 0,
    bottom: (_padding$bottom = padding.bottom) != null ? _padding$bottom : 0,
    left: (_padding$left = padding.left) != null ? _padding$left : 0
  };
}
function getPaddingObject(padding) {
  return typeof padding !== "number" ? expandPaddingObject(padding) : {
    top: padding,
    right: padding,
    bottom: padding,
    left: padding
  };
}
function rectToClientRect(rect) {
  const {
    x,
    y,
    width,
    height
  } = rect;
  return {
    width,
    height,
    top: y,
    left: x,
    right: x + width,
    bottom: y + height,
    x,
    y
  };
}

// node_modules/.pnpm/@floating-ui+core@1.8.0/node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function computeCoordsFromPlacement(_ref, placement, rtl) {
  let {
    reference,
    floating
  } = _ref;
  const sideAxis = getSideAxis(placement);
  const alignmentAxis = getAlignmentAxis(placement);
  const alignLength = getAxisLength(alignmentAxis);
  const side = getSide(placement);
  const isVertical = sideAxis === "y";
  const commonX = reference.x + reference.width / 2 - floating.width / 2;
  const commonY = reference.y + reference.height / 2 - floating.height / 2;
  const commonAlign = reference[alignLength] / 2 - floating[alignLength] / 2;
  let coords;
  switch (side) {
    case "top":
      coords = {
        x: commonX,
        y: reference.y - floating.height
      };
      break;
    case "bottom":
      coords = {
        x: commonX,
        y: reference.y + reference.height
      };
      break;
    case "right":
      coords = {
        x: reference.x + reference.width,
        y: commonY
      };
      break;
    case "left":
      coords = {
        x: reference.x - floating.width,
        y: commonY
      };
      break;
    default:
      coords = {
        x: reference.x,
        y: reference.y
      };
  }
  const alignment = getAlignment(placement);
  if (alignment) {
    coords[alignmentAxis] += commonAlign * (alignment === "end" ? 1 : -1) * (rtl && isVertical ? -1 : 1);
  }
  return coords;
}
async function detectOverflow(state, options) {
  var _await$platform$isEle;
  if (options === void 0) {
    options = {};
  }
  const {
    x,
    y,
    platform: platform2,
    rects,
    elements,
    strategy
  } = state;
  const {
    boundary = "clippingAncestors",
    rootBoundary = "viewport",
    elementContext = "floating",
    altBoundary = false,
    padding = 0
  } = evaluate(options, state);
  const paddingObject = getPaddingObject(padding);
  const altContext = elementContext === "floating" ? "reference" : "floating";
  const element = elements[altBoundary ? altContext : elementContext];
  const clippingClientRect = rectToClientRect(await platform2.getClippingRect({
    element: ((_await$platform$isEle = await (platform2.isElement == null ? void 0 : platform2.isElement(element))) != null ? _await$platform$isEle : true) ? element : element.contextElement || await (platform2.getDocumentElement == null ? void 0 : platform2.getDocumentElement(elements.floating)),
    boundary,
    rootBoundary,
    strategy
  }));
  const rect = elementContext === "floating" ? {
    x,
    y,
    width: rects.floating.width,
    height: rects.floating.height
  } : rects.reference;
  const offsetParent = await (platform2.getOffsetParent == null ? void 0 : platform2.getOffsetParent(elements.floating));
  const offsetScale = await (platform2.isElement == null ? void 0 : platform2.isElement(offsetParent)) && await (platform2.getScale == null ? void 0 : platform2.getScale(offsetParent)) || {
    x: 1,
    y: 1
  };
  const elementClientRect = rectToClientRect(platform2.convertOffsetParentRelativeRectToViewportRelativeRect ? await platform2.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements,
    rect,
    offsetParent,
    strategy
  }) : rect);
  return {
    top: (clippingClientRect.top - elementClientRect.top + paddingObject.top) / offsetScale.y,
    bottom: (elementClientRect.bottom - clippingClientRect.bottom + paddingObject.bottom) / offsetScale.y,
    left: (clippingClientRect.left - elementClientRect.left + paddingObject.left) / offsetScale.x,
    right: (elementClientRect.right - clippingClientRect.right + paddingObject.right) / offsetScale.x
  };
}
var MAX_RESET_COUNT = 50;
var computePosition = async (reference, floating, config) => {
  const {
    placement = "bottom",
    strategy = "absolute",
    middleware = [],
    platform: platform2
  } = config;
  const platformWithDetectOverflow = platform2.detectOverflow ? platform2 : {
    ...platform2,
    detectOverflow
  };
  const rtl = await (platform2.isRTL == null ? void 0 : platform2.isRTL(floating));
  let rects = await platform2.getElementRects({
    reference,
    floating,
    strategy
  });
  let {
    x,
    y
  } = computeCoordsFromPlacement(rects, placement, rtl);
  let statefulPlacement = placement;
  let resetCount = 0;
  const middlewareData = {};
  for (let i = 0; i < middleware.length; i++) {
    const currentMiddleware = middleware[i];
    if (!currentMiddleware) {
      continue;
    }
    const {
      name,
      fn
    } = currentMiddleware;
    const {
      x: nextX,
      y: nextY,
      data,
      reset
    } = await fn({
      x,
      y,
      initialPlacement: placement,
      placement: statefulPlacement,
      strategy,
      middlewareData,
      rects,
      platform: platformWithDetectOverflow,
      elements: {
        reference,
        floating
      }
    });
    x = nextX != null ? nextX : x;
    y = nextY != null ? nextY : y;
    middlewareData[name] = {
      ...middlewareData[name],
      ...data
    };
    if (reset && resetCount < MAX_RESET_COUNT) {
      resetCount++;
      if (typeof reset === "object") {
        if (reset.placement) {
          statefulPlacement = reset.placement;
        }
        if (reset.rects) {
          rects = reset.rects === true ? await platform2.getElementRects({
            reference,
            floating,
            strategy
          }) : reset.rects;
        }
        ({
          x,
          y
        } = computeCoordsFromPlacement(rects, statefulPlacement, rtl));
      }
      i = -1;
    }
  }
  return {
    x,
    y,
    placement: statefulPlacement,
    strategy,
    middlewareData
  };
};
var originSides = /* @__PURE__ */ new Set(["left", "top"]);
async function convertValueToCoords(state, options) {
  const {
    placement,
    platform: platform2,
    elements
  } = state;
  const rtl = await (platform2.isRTL == null ? void 0 : platform2.isRTL(elements.floating));
  const side = getSide(placement);
  const alignment = getAlignment(placement);
  const isVertical = getSideAxis(placement) === "y";
  const mainAxisMulti = originSides.has(side) ? -1 : 1;
  const crossAxisMulti = rtl && isVertical ? -1 : 1;
  const rawValue = evaluate(options, state);
  let {
    mainAxis,
    crossAxis,
    alignmentAxis
  } = typeof rawValue === "number" ? {
    mainAxis: rawValue,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: rawValue.mainAxis || 0,
    crossAxis: rawValue.crossAxis || 0,
    alignmentAxis: rawValue.alignmentAxis
  };
  if (alignment && typeof alignmentAxis === "number") {
    crossAxis = alignment === "end" ? alignmentAxis * -1 : alignmentAxis;
  }
  return isVertical ? {
    x: crossAxis * crossAxisMulti,
    y: mainAxis * mainAxisMulti
  } : {
    x: mainAxis * mainAxisMulti,
    y: crossAxis * crossAxisMulti
  };
}
var offset = function(options) {
  if (options === void 0) {
    options = 0;
  }
  return {
    name: "offset",
    options,
    async fn(state) {
      var _middlewareData$offse, _middlewareData$arrow;
      const {
        x,
        y,
        placement,
        middlewareData
      } = state;
      const diffCoords = await convertValueToCoords(state, options);
      if (placement === ((_middlewareData$offse = middlewareData.offset) == null ? void 0 : _middlewareData$offse.placement) && (_middlewareData$arrow = middlewareData.arrow) != null && _middlewareData$arrow.alignmentOffset) {
        return {};
      }
      return {
        x: x + diffCoords.x,
        y: y + diffCoords.y,
        data: {
          ...diffCoords,
          placement
        }
      };
    }
  };
};
var shift = function(options) {
  if (options === void 0) {
    options = {};
  }
  return {
    name: "shift",
    options,
    async fn(state) {
      const {
        x,
        y,
        placement,
        platform: platform2
      } = state;
      const {
        mainAxis: checkMainAxis = true,
        crossAxis: checkCrossAxis = false,
        limiter = {
          fn: (_ref) => {
            let {
              x: x2,
              y: y2
            } = _ref;
            return {
              x: x2,
              y: y2
            };
          }
        },
        ...detectOverflowOptions
      } = evaluate(options, state);
      const coords = {
        x,
        y
      };
      const overflow = await platform2.detectOverflow(state, detectOverflowOptions);
      const crossAxis = getSideAxis(placement);
      const mainAxis = getOppositeAxis(crossAxis);
      let mainAxisCoord = coords[mainAxis];
      let crossAxisCoord = coords[crossAxis];
      const clampCoord = (axis, coord) => clamp(coord + overflow[axis === "y" ? "top" : "left"], coord, coord - overflow[axis === "y" ? "bottom" : "right"]);
      if (checkMainAxis) {
        mainAxisCoord = clampCoord(mainAxis, mainAxisCoord);
      }
      if (checkCrossAxis) {
        crossAxisCoord = clampCoord(crossAxis, crossAxisCoord);
      }
      const limitedCoords = limiter.fn({
        ...state,
        [mainAxis]: mainAxisCoord,
        [crossAxis]: crossAxisCoord
      });
      return {
        ...limitedCoords,
        data: {
          x: limitedCoords.x - x,
          y: limitedCoords.y - y,
          enabled: {
            [mainAxis]: checkMainAxis,
            [crossAxis]: checkCrossAxis
          }
        }
      };
    }
  };
};

// node_modules/.pnpm/@floating-ui+utils@0.2.12/node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function hasWindow() {
  return typeof window !== "undefined";
}
function getNodeName(node) {
  if (isNode(node)) {
    return (node.nodeName || "").toLowerCase();
  }
  return "#document";
}
function getWindow(node) {
  var _node$ownerDocument;
  return (node == null || (_node$ownerDocument = node.ownerDocument) == null ? void 0 : _node$ownerDocument.defaultView) || window;
}
function getDocumentElement(node) {
  var _ref;
  return (_ref = (isNode(node) ? node.ownerDocument : node.document) || window.document) == null ? void 0 : _ref.documentElement;
}
function isNode(value) {
  if (!hasWindow()) {
    return false;
  }
  return value instanceof Node || value instanceof getWindow(value).Node;
}
function isElement(value) {
  if (!hasWindow()) {
    return false;
  }
  return value instanceof Element || value instanceof getWindow(value).Element;
}
function isHTMLElement(value) {
  if (!hasWindow()) {
    return false;
  }
  return value instanceof HTMLElement || value instanceof getWindow(value).HTMLElement;
}
function isShadowRoot(value) {
  if (!hasWindow() || typeof ShadowRoot === "undefined") {
    return false;
  }
  return value instanceof ShadowRoot || value instanceof getWindow(value).ShadowRoot;
}
function isOverflowElement(element) {
  const {
    overflow,
    overflowX,
    overflowY,
    display
  } = getComputedStyle2(element);
  return /auto|scroll|overlay|hidden|clip/.test(overflow + overflowY + overflowX) && display !== "inline" && display !== "contents";
}
function isTableElement(element) {
  return /^(table|td|th)$/.test(getNodeName(element));
}
function isTopLayer(element) {
  try {
    if (element.matches(":popover-open")) {
      return true;
    }
  } catch (_e) {
  }
  try {
    return element.matches(":modal");
  } catch (_e) {
    return false;
  }
}
var willChangeRe = /transform|translate|scale|rotate|perspective|filter/;
var containRe = /paint|layout|strict|content/;
var isNotNone = (value) => !!value && value !== "none";
var isWebKitValue;
function isContainingBlock(elementOrCss) {
  const css = isElement(elementOrCss) ? getComputedStyle2(elementOrCss) : elementOrCss;
  return isNotNone(css.transform) || isNotNone(css.translate) || isNotNone(css.scale) || isNotNone(css.rotate) || isNotNone(css.perspective) || !isWebKit() && (isNotNone(css.backdropFilter) || isNotNone(css.filter)) || willChangeRe.test(css.willChange || "") || containRe.test(css.contain || "");
}
function getContainingBlock(element) {
  let currentNode = getParentNode(element);
  while (isHTMLElement(currentNode) && !isLastTraversableNode(currentNode)) {
    if (isContainingBlock(currentNode)) {
      return currentNode;
    } else if (isTopLayer(currentNode)) {
      return null;
    }
    currentNode = getParentNode(currentNode);
  }
  return null;
}
function isWebKit() {
  if (isWebKitValue == null) {
    isWebKitValue = typeof CSS !== "undefined" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none");
  }
  return isWebKitValue;
}
function isLastTraversableNode(node) {
  return /^(html|body|#document)$/.test(getNodeName(node));
}
function getComputedStyle2(element) {
  return getWindow(element).getComputedStyle(element);
}
function getNodeScroll(element) {
  if (isElement(element)) {
    return {
      scrollLeft: element.scrollLeft,
      scrollTop: element.scrollTop
    };
  }
  return {
    scrollLeft: element.scrollX,
    scrollTop: element.scrollY
  };
}
function getParentNode(node) {
  if (getNodeName(node) === "html") {
    return node;
  }
  const result = (
    // Step into the shadow DOM of the parent of a slotted node.
    node.assignedSlot || // DOM Element detected.
    node.parentNode || // ShadowRoot detected.
    isShadowRoot(node) && node.host || // Fallback.
    getDocumentElement(node)
  );
  return isShadowRoot(result) ? result.host : result;
}
function getNearestOverflowAncestor(node) {
  const parentNode = getParentNode(node);
  if (isLastTraversableNode(parentNode)) {
    return (node.ownerDocument || node).body;
  }
  if (isHTMLElement(parentNode) && isOverflowElement(parentNode)) {
    return parentNode;
  }
  return getNearestOverflowAncestor(parentNode);
}
function getOverflowAncestors(node, list, traverseIframes) {
  var _node$ownerDocument2;
  if (list === void 0) {
    list = [];
  }
  if (traverseIframes === void 0) {
    traverseIframes = true;
  }
  const scrollableAncestor = getNearestOverflowAncestor(node);
  const isBody = scrollableAncestor === ((_node$ownerDocument2 = node.ownerDocument) == null ? void 0 : _node$ownerDocument2.body);
  const win = getWindow(scrollableAncestor);
  if (isBody) {
    const frameElement = getFrameElement(win);
    return list.concat(win, win.visualViewport || [], isOverflowElement(scrollableAncestor) ? scrollableAncestor : [], frameElement && traverseIframes ? getOverflowAncestors(frameElement) : []);
  } else {
    return list.concat(scrollableAncestor, getOverflowAncestors(scrollableAncestor, [], traverseIframes));
  }
}
function getFrameElement(win) {
  return win.parent && Object.getPrototypeOf(win.parent) ? win.frameElement : null;
}

// node_modules/.pnpm/@floating-ui+dom@1.8.0/node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function getCssDimensions(element) {
  const css = getComputedStyle2(element);
  let width = parseFloat(css.width) || 0;
  let height = parseFloat(css.height) || 0;
  const hasOffset = isHTMLElement(element);
  const offsetWidth = hasOffset ? element.offsetWidth : width;
  const offsetHeight = hasOffset ? element.offsetHeight : height;
  const shouldFallback = round(width) !== offsetWidth || round(height) !== offsetHeight;
  if (shouldFallback) {
    width = offsetWidth;
    height = offsetHeight;
  }
  return {
    width,
    height,
    $: shouldFallback
  };
}
function unwrapElement(element) {
  return !isElement(element) ? element.contextElement : element;
}
function getScale(element) {
  const domElement = unwrapElement(element);
  if (!isHTMLElement(domElement)) {
    return createCoords(1);
  }
  const rect = domElement.getBoundingClientRect();
  const {
    width,
    height,
    $
  } = getCssDimensions(domElement);
  let x = ($ ? round(rect.width) : rect.width) / width;
  let y = ($ ? round(rect.height) : rect.height) / height;
  if (!x || !Number.isFinite(x)) {
    x = 1;
  }
  if (!y || !Number.isFinite(y)) {
    y = 1;
  }
  return {
    x,
    y
  };
}
var noOffsets = /* @__PURE__ */ createCoords(0);
function getVisualOffsets(element) {
  const win = getWindow(element);
  if (!isWebKit() || !win.visualViewport) {
    return noOffsets;
  }
  return {
    x: win.visualViewport.offsetLeft,
    y: win.visualViewport.offsetTop
  };
}
function shouldAddVisualOffsets(element, isFixed, floatingOffsetParent) {
  if (isFixed === void 0) {
    isFixed = false;
  }
  return !!floatingOffsetParent && isFixed && floatingOffsetParent === getWindow(element);
}
function getBoundingClientRect(element, includeScale, isFixedStrategy, offsetParent) {
  if (includeScale === void 0) {
    includeScale = false;
  }
  if (isFixedStrategy === void 0) {
    isFixedStrategy = false;
  }
  const clientRect = element.getBoundingClientRect();
  const domElement = unwrapElement(element);
  let scale = createCoords(1);
  if (includeScale) {
    if (offsetParent) {
      if (isElement(offsetParent)) {
        scale = getScale(offsetParent);
      }
    } else {
      scale = getScale(element);
    }
  }
  const visualOffsets = shouldAddVisualOffsets(domElement, isFixedStrategy, offsetParent) ? getVisualOffsets(domElement) : createCoords(0);
  let x = (clientRect.left + visualOffsets.x) / scale.x;
  let y = (clientRect.top + visualOffsets.y) / scale.y;
  let width = clientRect.width / scale.x;
  let height = clientRect.height / scale.y;
  if (domElement && offsetParent) {
    const win = getWindow(domElement);
    const offsetWin = isElement(offsetParent) ? getWindow(offsetParent) : offsetParent;
    let currentWin = win;
    let currentIFrame = getFrameElement(currentWin);
    while (currentIFrame && offsetWin !== currentWin) {
      const iframeScale = getScale(currentIFrame);
      const iframeRect = currentIFrame.getBoundingClientRect();
      const css = getComputedStyle2(currentIFrame);
      const left = iframeRect.left + (currentIFrame.clientLeft + parseFloat(css.paddingLeft)) * iframeScale.x;
      const top = iframeRect.top + (currentIFrame.clientTop + parseFloat(css.paddingTop)) * iframeScale.y;
      x *= iframeScale.x;
      y *= iframeScale.y;
      width *= iframeScale.x;
      height *= iframeScale.y;
      x += left;
      y += top;
      currentWin = getWindow(currentIFrame);
      currentIFrame = getFrameElement(currentWin);
    }
  }
  return rectToClientRect({
    width,
    height,
    x,
    y
  });
}
function getWindowScrollBarX(element, rect) {
  const leftScroll = getNodeScroll(element).scrollLeft;
  if (!rect) {
    return getBoundingClientRect(getDocumentElement(element)).left + leftScroll;
  }
  return rect.left + leftScroll;
}
function getHTMLOffset(documentElement, scroll) {
  const htmlRect = documentElement.getBoundingClientRect();
  const x = htmlRect.left + scroll.scrollLeft - getWindowScrollBarX(documentElement, htmlRect);
  const y = htmlRect.top + scroll.scrollTop;
  return {
    x,
    y
  };
}
function convertOffsetParentRelativeRectToViewportRelativeRect(_ref) {
  let {
    elements,
    rect,
    offsetParent,
    strategy
  } = _ref;
  const isFixed = strategy === "fixed";
  const documentElement = getDocumentElement(offsetParent);
  const topLayer = elements ? isTopLayer(elements.floating) : false;
  if (offsetParent === documentElement || topLayer && isFixed) {
    return rect;
  }
  let scroll = {
    scrollLeft: 0,
    scrollTop: 0
  };
  let scale = createCoords(1);
  const offsets = createCoords(0);
  const isOffsetParentAnElement = isHTMLElement(offsetParent);
  if (isOffsetParentAnElement || !isFixed) {
    if (getNodeName(offsetParent) !== "body" || isOverflowElement(documentElement)) {
      scroll = getNodeScroll(offsetParent);
    }
    if (isOffsetParentAnElement) {
      const offsetRect = getBoundingClientRect(offsetParent);
      scale = getScale(offsetParent);
      offsets.x = offsetRect.x + offsetParent.clientLeft;
      offsets.y = offsetRect.y + offsetParent.clientTop;
    }
  }
  const htmlOffset = documentElement && !isOffsetParentAnElement && !isFixed ? getHTMLOffset(documentElement, scroll) : createCoords(0);
  return {
    width: rect.width * scale.x,
    height: rect.height * scale.y,
    x: rect.x * scale.x - scroll.scrollLeft * scale.x + offsets.x + htmlOffset.x,
    y: rect.y * scale.y - scroll.scrollTop * scale.y + offsets.y + htmlOffset.y
  };
}
function getClientRects(element) {
  return element.getClientRects ? Array.from(element.getClientRects()) : [];
}
function getDocumentRect(html) {
  const scroll = getNodeScroll(html);
  const body = html.ownerDocument.body;
  const width = max(html.scrollWidth, html.clientWidth, body.scrollWidth, body.clientWidth);
  const height = max(html.scrollHeight, html.clientHeight, body.scrollHeight, body.clientHeight);
  let x = -scroll.scrollLeft + getWindowScrollBarX(html);
  const y = -scroll.scrollTop;
  if (getComputedStyle2(body).direction === "rtl") {
    x += max(html.clientWidth, body.clientWidth) - width;
  }
  return {
    width,
    height,
    x,
    y
  };
}
var SCROLLBAR_MAX = 25;
function getViewportRect(element, strategy, rootBoundary) {
  if (rootBoundary === void 0) {
    rootBoundary = "viewport";
  }
  const isLayoutViewport = rootBoundary === "layoutViewport";
  const win = getWindow(element);
  const html = getDocumentElement(element);
  const visualViewport = win.visualViewport;
  let width = html.clientWidth;
  let height = html.clientHeight;
  let x = 0;
  let y = 0;
  if (visualViewport) {
    const layoutRelativeClientCoords = !isWebKit() || strategy === "fixed";
    if (isLayoutViewport) {
      if (!layoutRelativeClientCoords) {
        x = -visualViewport.offsetLeft;
        y = -visualViewport.offsetTop;
      }
    } else {
      width = visualViewport.width;
      height = visualViewport.height;
      if (layoutRelativeClientCoords) {
        x = visualViewport.offsetLeft;
        y = visualViewport.offsetTop;
      }
    }
  }
  const windowScrollbarX = getWindowScrollBarX(html);
  if (windowScrollbarX <= 0) {
    const doc = html.ownerDocument;
    const body = doc.body;
    const bodyStyles = getComputedStyle(body);
    const bodyMarginInline = doc.compatMode === "CSS1Compat" ? parseFloat(bodyStyles.marginLeft) + parseFloat(bodyStyles.marginRight) || 0 : 0;
    const reservedWidth = Math.abs(html.clientWidth - body.clientWidth - bodyMarginInline);
    const gutter = getComputedStyle(html).scrollbarGutter === "stable both-edges" ? reservedWidth / 2 : reservedWidth;
    if (gutter <= SCROLLBAR_MAX) {
      width -= gutter;
    }
  }
  return {
    width,
    height,
    x,
    y
  };
}
function getInnerBoundingClientRect(element, strategy) {
  const clientRect = getBoundingClientRect(element, true, strategy === "fixed");
  const top = clientRect.top + element.clientTop;
  const left = clientRect.left + element.clientLeft;
  const scale = getScale(element);
  const width = element.clientWidth * scale.x;
  const height = element.clientHeight * scale.y;
  const x = left * scale.x;
  const y = top * scale.y;
  return {
    width,
    height,
    x,
    y
  };
}
function getClientRectFromClippingAncestor(element, clippingAncestor, strategy) {
  let rect;
  if (clippingAncestor === "viewport" || clippingAncestor === "layoutViewport") {
    rect = getViewportRect(element, strategy, clippingAncestor);
  } else if (clippingAncestor === "document") {
    rect = getDocumentRect(getDocumentElement(element));
  } else if (isElement(clippingAncestor)) {
    rect = getInnerBoundingClientRect(clippingAncestor, strategy);
  } else {
    const visualOffsets = getVisualOffsets(element);
    rect = {
      x: clippingAncestor.x - visualOffsets.x,
      y: clippingAncestor.y - visualOffsets.y,
      width: clippingAncestor.width,
      height: clippingAncestor.height
    };
  }
  return rectToClientRect(rect);
}
function getClippingElementAncestors(element, cache) {
  const cachedResult = cache.get(element);
  if (cachedResult) {
    return cachedResult;
  }
  let result = getOverflowAncestors(element, [], false).filter((el) => isElement(el) && getNodeName(el) !== "body");
  let lastKeptComputedStyle = null;
  const elementIsFixed = getComputedStyle2(element).position === "fixed";
  let currentNode = elementIsFixed ? getParentNode(element) : element;
  while (isElement(currentNode) && !isLastTraversableNode(currentNode)) {
    const computedStyle = getComputedStyle2(currentNode);
    const currentNodeIsContaining = isContainingBlock(currentNode);
    const lastPosition = lastKeptComputedStyle ? lastKeptComputedStyle.position : elementIsFixed ? "fixed" : "";
    const shouldDropCurrentNode = !currentNodeIsContaining && (lastPosition === "fixed" || lastPosition === "absolute" && computedStyle.position === "static");
    if (shouldDropCurrentNode) {
      result = result.filter((ancestor) => ancestor !== currentNode);
    } else {
      lastKeptComputedStyle = computedStyle;
    }
    currentNode = getParentNode(currentNode);
  }
  cache.set(element, result);
  return result;
}
function getClippingRect(_ref) {
  let {
    element,
    boundary,
    rootBoundary,
    strategy
  } = _ref;
  const elementClippingAncestors = boundary === "clippingAncestors" ? isTopLayer(element) ? [] : getClippingElementAncestors(element, this._c) : [].concat(boundary);
  const clippingAncestors = [...elementClippingAncestors, rootBoundary];
  const firstRect = getClientRectFromClippingAncestor(element, clippingAncestors[0], strategy);
  let top = firstRect.top;
  let right = firstRect.right;
  let bottom = firstRect.bottom;
  let left = firstRect.left;
  for (let i = 1; i < clippingAncestors.length; i++) {
    const rect = getClientRectFromClippingAncestor(element, clippingAncestors[i], strategy);
    top = max(rect.top, top);
    right = min(rect.right, right);
    bottom = min(rect.bottom, bottom);
    left = max(rect.left, left);
  }
  return {
    width: right - left,
    height: bottom - top,
    x: left,
    y: top
  };
}
function getDimensions(element) {
  const {
    width,
    height
  } = getCssDimensions(element);
  return {
    width,
    height
  };
}
function getRectRelativeToOffsetParent(element, offsetParent, strategy) {
  const isOffsetParentAnElement = isHTMLElement(offsetParent);
  const documentElement = getDocumentElement(offsetParent);
  const isFixed = strategy === "fixed";
  const rect = getBoundingClientRect(element, true, isFixed, offsetParent);
  let scroll = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const offsets = createCoords(0);
  if (isOffsetParentAnElement || !isFixed) {
    if (getNodeName(offsetParent) !== "body" || isOverflowElement(documentElement)) {
      scroll = getNodeScroll(offsetParent);
    }
    if (isOffsetParentAnElement) {
      const offsetRect = getBoundingClientRect(offsetParent, true, isFixed, offsetParent);
      offsets.x = offsetRect.x + offsetParent.clientLeft;
      offsets.y = offsetRect.y + offsetParent.clientTop;
    }
  }
  if (!isOffsetParentAnElement && documentElement) {
    offsets.x = getWindowScrollBarX(documentElement);
  }
  const htmlOffset = documentElement && !isOffsetParentAnElement && !isFixed ? getHTMLOffset(documentElement, scroll) : createCoords(0);
  const x = rect.left + scroll.scrollLeft - offsets.x - htmlOffset.x;
  const y = rect.top + scroll.scrollTop - offsets.y - htmlOffset.y;
  return {
    x,
    y,
    width: rect.width,
    height: rect.height
  };
}
function isStaticPositioned(element) {
  return getComputedStyle2(element).position === "static";
}
function getTrueOffsetParent(element, polyfill) {
  if (!isHTMLElement(element) || getComputedStyle2(element).position === "fixed") {
    return null;
  }
  if (polyfill) {
    return polyfill(element);
  }
  let rawOffsetParent = element.offsetParent;
  if (getDocumentElement(element) === rawOffsetParent) {
    rawOffsetParent = rawOffsetParent.ownerDocument.body;
  }
  return rawOffsetParent;
}
function getOffsetParent(element, polyfill) {
  const win = getWindow(element);
  if (isTopLayer(element)) {
    return win;
  }
  if (!isHTMLElement(element)) {
    let svgOffsetParent = getParentNode(element);
    while (svgOffsetParent && !isLastTraversableNode(svgOffsetParent)) {
      if (isElement(svgOffsetParent) && !isStaticPositioned(svgOffsetParent)) {
        return svgOffsetParent;
      }
      svgOffsetParent = getParentNode(svgOffsetParent);
    }
    return win;
  }
  let offsetParent = getTrueOffsetParent(element, polyfill);
  while (offsetParent && isTableElement(offsetParent) && isStaticPositioned(offsetParent)) {
    offsetParent = getTrueOffsetParent(offsetParent, polyfill);
  }
  if (offsetParent && isLastTraversableNode(offsetParent) && isStaticPositioned(offsetParent) && !isContainingBlock(offsetParent)) {
    return win;
  }
  return offsetParent || getContainingBlock(element) || win;
}
var getElementRects = async function(data) {
  const getOffsetParentFn = this.getOffsetParent || getOffsetParent;
  const getDimensionsFn = this.getDimensions;
  const floatingDimensions = await getDimensionsFn(data.floating);
  return {
    reference: getRectRelativeToOffsetParent(data.reference, await getOffsetParentFn(data.floating), data.strategy),
    floating: {
      x: 0,
      y: 0,
      width: floatingDimensions.width,
      height: floatingDimensions.height
    }
  };
};
function isRTL(element) {
  return getComputedStyle2(element).direction === "rtl";
}
var platform = {
  convertOffsetParentRelativeRectToViewportRelativeRect,
  getDocumentElement,
  getClippingRect,
  getOffsetParent,
  getElementRects,
  getClientRects,
  getDimensions,
  getScale,
  isElement,
  isRTL
};
function rectsAreEqual(a, b) {
  return a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;
}
function observeMove(element, onMove, ancestorResize) {
  let io = null;
  let timeoutId;
  const root = getDocumentElement(element);
  function cleanup() {
    var _io;
    clearTimeout(timeoutId);
    (_io = io) == null || _io.disconnect();
    io = null;
  }
  function refresh(skip, threshold) {
    if (skip === void 0) {
      skip = false;
    }
    if (threshold === void 0) {
      threshold = 1;
    }
    cleanup();
    const elementRectForRootMargin = element.getBoundingClientRect();
    const {
      left,
      top,
      width,
      height
    } = elementRectForRootMargin;
    if (!skip) {
      onMove();
    }
    if (!width || !height) {
      return;
    }
    const insetTop = floor(top);
    const insetRight = floor(root.clientWidth - (left + width));
    const insetBottom = floor(root.clientHeight - (top + height));
    const insetLeft = floor(left);
    const rootMargin = -insetTop + "px " + -insetRight + "px " + -insetBottom + "px " + -insetLeft + "px";
    const options = {
      rootMargin,
      threshold: max(0, min(1, threshold)) || 1
    };
    let isFirstUpdate = true;
    function handleObserve(entries) {
      const ratio = entries[0].intersectionRatio;
      if (!rectsAreEqual(elementRectForRootMargin, element.getBoundingClientRect())) {
        return refresh();
      }
      if (ratio !== threshold) {
        if (!isFirstUpdate) {
          return refresh();
        }
        if (!ratio) {
          timeoutId = setTimeout(() => {
            refresh(false, 1e-7);
          }, 1e3);
        } else {
          refresh(false, ratio);
        }
      }
      isFirstUpdate = false;
    }
    try {
      io = new IntersectionObserver(handleObserve, {
        ...options,
        // Handle <iframe>s
        root: root.ownerDocument
      });
    } catch (_e) {
      io = new IntersectionObserver(handleObserve, options);
    }
    io.observe(element);
  }
  const win = getWindow(element);
  const handleResize = () => refresh(ancestorResize);
  win.addEventListener("resize", handleResize);
  refresh(true);
  return () => {
    win.removeEventListener("resize", handleResize);
    cleanup();
  };
}
function autoUpdate(reference, floating, update, options) {
  if (options === void 0) {
    options = {};
  }
  const {
    ancestorScroll = true,
    ancestorResize = true,
    elementResize = typeof ResizeObserver === "function",
    layoutShift = typeof IntersectionObserver === "function",
    animationFrame = false
  } = options;
  const referenceEl = unwrapElement(reference);
  const ancestors = ancestorScroll || ancestorResize ? [...referenceEl ? getOverflowAncestors(referenceEl) : [], ...floating ? getOverflowAncestors(floating) : []] : [];
  ancestors.forEach((ancestor) => {
    ancestorScroll && ancestor.addEventListener("scroll", update);
    ancestorResize && ancestor.addEventListener("resize", update);
  });
  const cleanupIo = referenceEl && layoutShift ? observeMove(referenceEl, update, ancestorResize) : null;
  let reobserveFrame = -1;
  let resizeObserver = null;
  if (elementResize) {
    resizeObserver = new ResizeObserver((_ref) => {
      let [firstEntry] = _ref;
      if (firstEntry && firstEntry.target === referenceEl && resizeObserver && floating) {
        resizeObserver.unobserve(floating);
        cancelAnimationFrame(reobserveFrame);
        reobserveFrame = requestAnimationFrame(() => {
          var _resizeObserver;
          (_resizeObserver = resizeObserver) == null || _resizeObserver.observe(floating);
        });
      }
      update();
    });
    if (referenceEl && !animationFrame) {
      resizeObserver.observe(referenceEl);
    }
    if (floating) {
      resizeObserver.observe(floating);
    }
  }
  let frameId;
  let prevRefRect = animationFrame ? getBoundingClientRect(reference) : null;
  if (animationFrame) {
    frameLoop();
  }
  function frameLoop() {
    const nextRefRect = getBoundingClientRect(reference);
    if (prevRefRect && !rectsAreEqual(prevRefRect, nextRefRect)) {
      update();
    }
    prevRefRect = nextRefRect;
    frameId = requestAnimationFrame(frameLoop);
  }
  update();
  return () => {
    var _resizeObserver2;
    ancestors.forEach((ancestor) => {
      ancestorScroll && ancestor.removeEventListener("scroll", update);
      ancestorResize && ancestor.removeEventListener("resize", update);
    });
    cleanupIo == null || cleanupIo();
    (_resizeObserver2 = resizeObserver) == null || _resizeObserver2.disconnect();
    resizeObserver = null;
    if (animationFrame) {
      cancelAnimationFrame(frameId);
    }
  };
}
var offset2 = offset;
var shift2 = shift;
var computePosition2 = (reference, floating, options) => {
  const cache = /* @__PURE__ */ new Map();
  const mergedOptions = options != null ? options : {};
  const platformWithCache = {
    ...platform,
    ...mergedOptions.platform,
    _c: cache
  };
  return computePosition(reference, floating, {
    ...mergedOptions,
    platform: platformWithCache
  });
};

// src/ModelSelect.tsx
var import_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");

// src/ModelSelect.module.css
var ModelSelect_default = { "modelCaption": "codex-selector_modelCaption", "fastButton": "codex-selector_fastButton", "providers": "codex-selector_providers", "optionCopy": "codex-selector_optionCopy", "error": "codex-selector_error", "cell": "codex-selector_cell", "triggerLabel": "codex-selector_triggerLabel", "modelHeading": "codex-selector_modelHeading", "settingsPicker": "codex-selector_settingsPicker", "cellLabel": "codex-selector_cellLabel", "effortStops": "codex-selector_effortStops", "effortFill": "codex-selector_effortFill", "dialogContent": "codex-selector_dialogContent", "menu": "codex-selector_menu", "triggerPrefix": "codex-selector_triggerPrefix", "triggerEffort": "codex-selector_triggerEffort", "catalog": "codex-selector_catalog", "embedded": "codex-selector_embedded", "resetEffort": "codex-selector_resetEffort", "dialog": "codex-selector_dialog", "root": "codex-selector_root", "providerCaption": "codex-selector_providerCaption", "warning": "codex-selector_warning", "groups": "codex-selector_groups", "cellValue": "codex-selector_cellValue", "effortCard": "codex-selector_effortCard", "modelName": "codex-selector_modelName", "cellChevron": "codex-selector_cellChevron", "search": "codex-selector_search", "floating": "codex-selector_floating", "catalogMenu": "codex-selector_catalogMenu", "labeledTrigger": "codex-selector_labeledTrigger", "empty": "codex-selector_empty", "effortTrack": "codex-selector_effortTrack", "chevron": "codex-selector_chevron", "chevronOpen": "codex-selector_chevronOpen", "brand": "codex-selector_brand", "selected": "codex-selector_selected", "trigger": "codex-selector_trigger", "status": "codex-selector_status", "provider": "codex-selector_provider", "check": "codex-selector_check", "cardHeading": "codex-selector_cardHeading", "option": "codex-selector_option", "energyIcon": "codex-selector_energyIcon", "triggerFast": "codex-selector_triggerFast", "effortCaption": "codex-selector_effortCaption", "brandMask": "codex-selector_brandMask", "retry": "codex-selector_retry" };
var cssText = '.codex-selector_root {\n  min-width: 0;\n  position: relative;\n}\n\n.codex-selector_settingsPicker .codex-selector_menu {\n  max-height: min(360px, 45vh);\n  inset: calc(100% + 8px) auto auto 0;\n}\n\n.codex-selector_settingsPicker .codex-selector_trigger {\n  max-width: 100%;\n}\n\n.codex-selector_trigger {\n  background: var(--dsw-alias-interactive-bg-hover);\n  min-width: 0;\n  max-width: min(360px, 45cqw);\n  height: 28px;\n  color: var(--dsw-alias-label-secondary);\n  cursor: pointer;\n  border: none;\n  border-radius: 24px;\n  outline: none;\n  align-items: center;\n  gap: 4px;\n  padding: 0 4px 0 8px;\n  font-size: 13px;\n  font-weight: 500;\n  line-height: 20px;\n  display: flex;\n}\n\n.codex-selector_trigger:hover:not(:disabled) {\n  background: var(--dsw-alias-interactive-bg-active);\n}\n\n.codex-selector_trigger:focus-visible {\n  box-shadow: 0 0 0 2px var(--dsw-alias-border-l3);\n}\n\n.codex-selector_trigger:disabled {\n  color: var(--dsw-alias-label-dimmed);\n  cursor: default;\n}\n\n.codex-selector_triggerLabel {\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  min-width: 0;\n  overflow: hidden;\n}\n\n.codex-selector_triggerPrefix {\n  flex: none;\n}\n\n.codex-selector_labeledTrigger {\n  width: 100%;\n  max-width: 100%;\n}\n\n.codex-selector_labeledTrigger .codex-selector_chevron {\n  margin-inline-start: auto;\n}\n\n.codex-selector_triggerFast {\n  color: var(--dsw-alias-label-primary);\n  flex: none;\n}\n\n.codex-selector_triggerEffort {\n  color: var(--dsw-alias-label-caption);\n  flex: none;\n}\n\n.codex-selector_chevron {\n  color: var(--dsw-alias-label-caption);\n  flex: none;\n  transition: transform .12s;\n}\n\n.codex-selector_chevronOpen {\n  transform: rotate(180deg);\n}\n\n.codex-selector_menu {\n  z-index: 20;\n  --dsw-elevation-stroke-color: var(--dsw-alias-border-l1);\n  width: max-content;\n  min-width: min(240px, 100vw - 32px);\n  max-width: min(420px, 100vw - 32px);\n  max-height: min(360px, 100vh - 96px);\n  box-shadow: var(--dsw-elevation-prominent);\n  color: var(--dsw-alias-label-primary);\n  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);\n  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);\n  border: 0;\n  border-radius: 18px;\n  flex-direction: column;\n  padding: 4px;\n  display: flex;\n  position: absolute;\n  bottom: calc(100% + 8px);\n  right: 0;\n  overflow: hidden;\n}\n\n.codex-selector_status, .codex-selector_empty {\n  color: var(--dsw-alias-label-tertiary);\n  padding: 10px;\n  font-size: 13px;\n  line-height: 20px;\n}\n\n.codex-selector_error, .codex-selector_warning {\n  background: var(--dsw-alias-interactive-bg-hover-danger);\n  color: var(--dsw-alias-state-error-primary);\n  border-radius: 8px;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 8px;\n  margin-bottom: 4px;\n  padding: 7px 8px;\n  font-size: 12px;\n  line-height: 18px;\n  display: flex;\n}\n\n.codex-selector_warning {\n  background: var(--dsw-alias-bg-module-platform);\n  color: var(--dsw-alias-state-warn-label);\n}\n\n.codex-selector_retry {\n  color: inherit;\n  font: inherit;\n  cursor: pointer;\n  background: none;\n  border: none;\n  flex: none;\n  padding: 0;\n  font-weight: 600;\n}\n\n.codex-selector_search {\n  box-sizing: border-box;\n  border: .5px solid var(--dsw-alias-border-l4);\n  background: var(--dsw-alias-bg-layer-1);\n  width: 100%;\n  min-height: 32px;\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  border-radius: 8px;\n  outline: none;\n  margin: 2px 0 4px;\n  padding: 5px 8px;\n}\n\n.codex-selector_search::placeholder {\n  color: var(--dsw-alias-label-dimmed);\n}\n\n.codex-selector_search:focus-visible {\n  border-color: var(--dsw-alias-brand-primary);\n}\n\n.codex-selector_groups {\n  min-height: 0;\n  overflow-y: auto;\n}\n\n.codex-selector_catalogMenu {\n  width: min(500px, 100vw - 32px);\n  max-width: 100%;\n}\n\n.codex-selector_catalog {\n  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);\n  gap: 4px;\n  height: 264px;\n  min-height: 0;\n  display: grid;\n}\n\n.codex-selector_providers {\n  border-inline-end: .5px solid var(--dsw-alias-border-l1);\n  min-height: 0;\n  padding-inline-end: 4px;\n  overflow-y: auto;\n}\n\n.codex-selector_catalog .codex-selector_option {\n  width: 100%;\n  min-width: 0;\n}\n\n.codex-selector_provider {\n  justify-content: space-between;\n}\n\n.codex-selector_provider .codex-selector_modelName {\n  flex: 1;\n}\n\n.codex-selector_brand {\n  flex: 0 0 16px;\n  place-items: center;\n  display: grid;\n}\n\n.codex-selector_brand img {\n  object-fit: contain;\n  display: block;\n}\n\n.codex-selector_brandMask {\n  background: currentColor;\n  display: block;\n  mask-position: center;\n  mask-size: contain;\n  mask-repeat: no-repeat;\n}\n\n.codex-selector_provider svg {\n  flex: none;\n}\n\n.codex-selector_provider > svg, .codex-selector_labeledTrigger .codex-selector_chevron {\n  width: 12px;\n  height: 12px;\n}\n\n.codex-selector_provider[aria-current="true"] {\n  background: var(--dsw-alias-interactive-bg-active);\n}\n\n.codex-selector_option {\n  box-sizing: border-box;\n  width: auto;\n  min-width: 100%;\n  min-height: 38px;\n  color: inherit;\n  text-align: left;\n  cursor: pointer;\n  background: none;\n  border: none;\n  border-radius: 10px;\n  outline: none;\n  align-items: center;\n  gap: 8px;\n  padding: 6px 8px;\n  display: flex;\n}\n\n.codex-selector_option:hover:not(:disabled), .codex-selector_option:focus-visible {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.codex-selector_selected {\n  background: none;\n}\n\n.codex-selector_option:disabled {\n  color: var(--dsw-alias-label-dimmed);\n  cursor: default;\n}\n\n.codex-selector_optionCopy {\n  flex-direction: column;\n  flex: 1;\n  min-width: 0;\n  display: flex;\n}\n\n.codex-selector_modelName {\n  color: inherit;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 20px;\n  overflow: hidden;\n}\n\n.codex-selector_check {\n  color: var(--dsw-alias-label-primary);\n  flex: 0 0 18px;\n  place-items: center;\n  display: grid;\n}\n\n.codex-selector_cell {\n  box-sizing: border-box;\n  width: auto;\n  min-width: 100%;\n  height: 40px;\n  color: var(--dsw-alias-label-primary);\n  cursor: pointer;\n  text-align: left;\n  background: none;\n  border: none;\n  border-radius: 10px;\n  align-items: center;\n  gap: 8px;\n  padding: 0 10px;\n  font-size: 14px;\n  line-height: 22px;\n  display: flex;\n}\n\n.codex-selector_cell:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.codex-selector_cellLabel {\n  white-space: nowrap;\n  flex: none;\n}\n\n.codex-selector_cellValue {\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  text-align: right;\n  min-width: 0;\n  color: var(--dsw-alias-label-tertiary);\n  flex: auto;\n  overflow: hidden;\n}\n\n.codex-selector_cellChevron {\n  color: var(--dsw-alias-label-tertiary);\n  flex: none;\n}\n\n.codex-selector_effortCard {\n  width: 246px;\n  max-width: calc(100vw - 48px);\n  padding: 7px 8px 10px;\n}\n\n.codex-selector_cardHeading {\n  grid-template-columns: 24px 1fr 24px;\n  align-items: center;\n  min-height: 22px;\n  display: grid;\n}\n\n.codex-selector_energyIcon {\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 23px;\n  line-height: 1;\n}\n\n.codex-selector_modelHeading, .codex-selector_effortCaption, .codex-selector_modelCaption, .codex-selector_resetEffort {\n  color: var(--dsw-alias-label-secondary);\n  cursor: pointer;\n  font: inherit;\n  background: none;\n  border: none;\n  justify-content: center;\n  align-items: center;\n  gap: 5px;\n  padding: 2px;\n  display: flex;\n}\n\n.codex-selector_effortCaption {\n  color: var(--dsw-alias-brand-primary);\n  font-size: 12px;\n}\n\n.codex-selector_modelCaption {\n  width: 100%;\n  margin: 2px 0 0;\n  font-size: 12px;\n  line-height: 18px;\n}\n\n.codex-selector_providerCaption {\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 100%;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11px;\n  line-height: 16px;\n  overflow: hidden;\n}\n\n.codex-selector_resetEffort {\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 20px;\n}\n\n.codex-selector_resetEffort:disabled {\n  opacity: .4;\n  cursor: default;\n}\n\n.codex-selector_effortTrack {\n  background: var(--dsw-alias-interactive-bg-hover);\n  border-radius: 20px;\n  height: 24px;\n  margin: 0 3px;\n  position: relative;\n}\n\n.codex-selector_effortFill {\n  border-radius: inherit;\n  background: var(--dsw-alias-brand-primary);\n  position: absolute;\n  inset: 0 auto 0 0;\n}\n\n.codex-selector_effortStops {\n  pointer-events: none;\n  justify-content: space-between;\n  align-items: center;\n  display: flex;\n  position: absolute;\n  inset: 0 12px;\n}\n\n.codex-selector_effortStops span {\n  background: var(--dsw-alias-label-tertiary);\n  opacity: .7;\n  border-radius: 50%;\n  width: 4px;\n  height: 4px;\n}\n\n.codex-selector_effortTrack input {\n  appearance: none;\n  cursor: pointer;\n  background: none;\n  width: 100%;\n  height: 24px;\n  margin: 0;\n  position: absolute;\n  inset: 0;\n}\n\n.codex-selector_effortTrack input::-webkit-slider-thumb {\n  appearance: none;\n  background: var(--dsw-alias-label-primary);\n  width: 28px;\n  height: 28px;\n  box-shadow: var(--dsw-elevation-prominent);\n  border-radius: 50%;\n}\n\n.codex-selector_effortTrack input::-moz-range-thumb {\n  background: var(--dsw-alias-label-primary);\n  border: none;\n  border-radius: 50%;\n  width: 28px;\n  height: 28px;\n}\n\n.codex-selector_effortTrack input:focus-visible {\n  outline: 2px solid var(--dsw-alias-brand-primary);\n  outline-offset: 4px;\n  border-radius: 20px;\n}\n\n.codex-selector_effortTrack input:disabled {\n  cursor: default;\n  opacity: .6;\n}\n\n.codex-selector_fastButton {\n  width: 24px;\n  height: 24px;\n  color: var(--dsw-alias-label-secondary);\n  cursor: pointer;\n  background: none;\n  border: none;\n  place-items: center;\n  padding: 0;\n  display: grid;\n}\n\n.codex-selector_fastButton[aria-pressed="true"] {\n  color: var(--dsw-alias-brand-primary);\n}\n\n.codex-selector_fastButton:disabled {\n  opacity: .35;\n  cursor: default;\n}\n\n.codex-selector_modelHeading {\n  border-radius: 6px;\n  flex-direction: column;\n  grid-column: 2;\n  justify-self: center;\n  gap: 0;\n  width: fit-content;\n  min-width: 0;\n  max-width: 100%;\n  min-height: 44px;\n  padding: 2px 6px;\n}\n\n.codex-selector_modelHeading:hover:not(:disabled), .codex-selector_modelHeading:focus-visible {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.codex-selector_modelHeading:active:not(:disabled) {\n  background: var(--dsw-alias-interactive-bg-active);\n}\n\n.codex-selector_modelHeading:focus-visible {\n  outline: 2px solid var(--dsw-alias-brand-primary);\n}\n\n.codex-selector_cardHeading {\n  margin-bottom: 12px;\n}\n\n.codex-selector_embedded .codex-selector_menu {\n  width: 100%;\n  min-width: 0;\n  max-width: 100%;\n  max-height: min(360px, 45vh);\n  margin-top: 8px;\n  position: relative;\n  inset: auto;\n}\n\n.codex-selector_embedded .codex-selector_trigger {\n  max-width: 100%;\n}\n\n.codex-selector_dialog {\n  width: min(560px, 100%);\n  min-height: 0;\n}\n\n.codex-selector_dialogContent {\n  min-height: 0;\n  overflow: hidden;\n}\n\n.codex-selector_dialog .codex-selector_groups {\n  max-height: min(420px, 50vh);\n  overflow-y: auto;\n}\n\n.codex-selector_dialog .codex-selector_search {\n  width: 100%;\n  margin: 0 0 8px;\n}\n\n.codex-selector_root[data-menu-side="below"] .codex-selector_menu {\n  top: calc(100% + 8px);\n  bottom: auto;\n}\n\n.codex-selector_root[data-menu-side="above"] .codex-selector_menu {\n  top: auto;\n  bottom: calc(100% + 8px);\n}\n\n.codex-selector_embedded[data-menu-side] .codex-selector_menu {\n  top: auto;\n  bottom: auto;\n}\n\n.codex-selector_floating {\n  z-index: 1000;\n  position: fixed;\n  bottom: auto;\n  right: auto;\n}\n';

// src/recent-models.ts
var WINDOW = 30 * 24 * 60 * 60 * 1e3;
var KEY = "dsh-codex-model-selector.choices.v1";
var routeKey = (route) => JSON.stringify([route.provider, route.model]);
function rankRecent(records, now) {
  const map = /* @__PURE__ */ new Map();
  for (const row of records) {
    if (row.time < now - WINDOW || row.time > now) continue;
    const key = routeKey(row), previous = map.get(key);
    map.set(key, { ...row, count: row.count + (previous?.count ?? 0), time: Math.max(row.time, previous?.time ?? 0) });
  }
  return [...map.values()].sort((a, b) => b.count - a.count || b.time - a.time || routeKey(a).localeCompare(routeKey(b)));
}
function parseRows(value, usage) {
  if (!Array.isArray(value)) throw new Error("invalid model usage records");
  return value.flatMap((entry) => {
    if (typeof entry !== "object" || entry === null) return [];
    const row = entry;
    if (typeof row.provider !== "string" || !row.provider || typeof row.model !== "string" || !row.model || typeof row.time !== "number" || !Number.isFinite(row.time)) return [];
    if (usage && row.purpose && row.purpose !== "assistant") return [];
    const count = usage ? 1 : row.count;
    if (typeof count !== "number" || !Number.isSafeInteger(count) || count < 1) return [];
    return [{ provider: row.provider, model: row.model, time: row.time, count }];
  });
}
var RecentModels = class {
  constructor(storage, request = (...args) => fetch(...args), now = Date.now) {
    this.storage = storage;
    this.request = request;
    this.now = now;
    try {
      this.choices = parseRows(JSON.parse(storage?.getItem(KEY) ?? "[]"), false);
    } catch {
    }
    this.publish(false, false);
  }
  choices = [];
  requests = [];
  listeners = /* @__PURE__ */ new Set();
  state = { routes: [], loading: false, unavailable: false };
  pending;
  abort = new AbortController();
  getSnapshot = () => this.state;
  subscribe = (listener) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };
  publish(loading, unavailable) {
    this.choices = this.choices.filter((row) => row.time >= this.now() - WINDOW && row.time <= this.now());
    this.state = { routes: rankRecent([...this.requests, ...this.choices], this.now()), loading, unavailable };
    for (const listener of this.listeners) listener();
  }
  /** 仅在会话选择成功后记录，编辑规则草稿和改推理档位不计数。 */
  recordChoice(route) {
    this.readChoices();
    this.choices.push({ provider: route.provider, model: route.model, count: 1, time: this.now() });
    this.publish(this.state.loading, this.state.unavailable);
    try {
      this.storage?.setItem(KEY, JSON.stringify(this.choices));
    } catch {
    }
  }
  /** 每次打开目录读取最新请求记录；并发打开共享同一次读取。 */
  refresh() {
    if (this.pending) return this.pending;
    this.readChoices();
    this.publish(true, false);
    this.pending = this.request("/usage/api", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "list" }), signal: this.abort.signal }).then(async (response) => {
      if (!response.ok) throw new Error("usage unavailable");
      const body = await response.json();
      if (body?.ok !== true) throw new Error("usage unavailable");
      this.requests = parseRows(body.records, true);
      this.publish(false, false);
    }).catch(() => {
      if (!this.abort.signal.aborted) this.publish(false, true);
    }).finally(() => {
      this.pending = void 0;
    });
    return this.pending;
  }
  readChoices() {
    try {
      const saved = this.storage?.getItem(KEY);
      if (saved !== void 0 && saved !== null) this.choices = parseRows(JSON.parse(saved), false);
    } catch {
    }
  }
  dispose() {
    this.abort.abort();
    this.listeners.clear();
  }
};

// src/recent-locales.ts
var recentLocales = {
  zh: { title: "\u9009\u62E9\u8865\u9F50\u6A21\u578B", close: "\u5173\u95ED", search: "\u641C\u7D22\u63D0\u4F9B\u5546\u6216\u6A21\u578B", providers: "\u6A21\u578B\u63D0\u4F9B\u5546", noMatch: "\u6CA1\u6709\u5339\u914D\u7684\u6A21\u578B\u3002", frequent: "\u5E38\u7528\u6A21\u578B", more: "\u66F4\u591A\u6A21\u578B", back: "\u8FD4\u56DE\u5E38\u7528\u6A21\u578B", empty: "\u6682\u65E0\u6700\u8FD1\u4F7F\u7528\u8BB0\u5F55\uFF0C\u8BF7\u4ECE\u66F4\u591A\u6A21\u578B\u4E2D\u9009\u62E9\u3002", unavailable: "\u8BF7\u6C42\u7528\u91CF\u5237\u65B0\u5931\u8D25\uFF0C\u6682\u7528\u5DF2\u6709\u8BB0\u5F55\u6392\u5E8F\u3002", loading: "\u6B63\u5728\u8BFB\u53D6\u6700\u8FD1\u4F7F\u7528\u8BB0\u5F55\u2026" },
  en: { title: "Choose completion model", close: "Close", search: "Search providers or models", providers: "Model providers", noMatch: "No matching models.", frequent: "Frequent models", more: "More models", back: "Back to frequent models", empty: "No recent usage. Choose from more models.", unavailable: "Usage refresh failed. Ranking existing records.", loading: "Loading recent usage\u2026" }
};

// src/provider-logos/antigravity-color.svg
var antigravity_color_default = 'data:image/svg+xml,<svg height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Antigravity</title><mask height="23" id="lobe-icons-antigravity-0-_R_0_" maskUnits="userSpaceOnUse" width="24" x="0" y="1"><path d="M21.751 22.607c1.34 1.005 3.35.335 1.508-1.508C17.73 15.74 18.904 1 12.037 1 5.17 1 6.342 15.74.815 21.1c-2.01 2.009.167 2.511 1.507 1.506 5.192-3.517 4.857-9.714 9.715-9.714 4.857 0 4.522 6.197 9.714 9.715z" fill="%23fff"></path></mask><g mask="url(%23lobe-icons-antigravity-0-_R_0_)"><g filter="url(%23lobe-icons-antigravity-1-_R_0_)"><path d="M-1.018-3.992c-.408 3.591 2.686 6.89 6.91 7.37 4.225.48 7.98-2.043 8.387-5.633.408-3.59-2.686-6.89-6.91-7.37-4.225-.479-7.98 2.043-8.387 5.633z" fill="%23FFE432"></path></g><g filter="url(%23lobe-icons-antigravity-2-_R_0_)"><path d="M15.269 7.747c1.058 4.557 5.691 7.374 10.348 6.293 4.657-1.082 7.575-5.653 6.516-10.21-1.058-4.556-5.691-7.374-10.348-6.292-4.657 1.082-7.575 5.653-6.516 10.21z" fill="%23FC413D"></path></g><g filter="url(%23lobe-icons-antigravity-3-_R_0_)"><path d="M-12.443 10.804c1.338 4.703 7.36 7.11 13.453 5.378 6.092-1.733 9.947-6.95 8.61-11.652C8.282-.173 2.26-2.58-3.833-.848-9.925.884-13.78 6.1-12.443 10.804z" fill="%2300B95C"></path></g><g filter="url(%23lobe-icons-antigravity-4-_R_0_)"><path d="M-12.443 10.804c1.338 4.703 7.36 7.11 13.453 5.378 6.092-1.733 9.947-6.95 8.61-11.652C8.282-.173 2.26-2.58-3.833-.848-9.925.884-13.78 6.1-12.443 10.804z" fill="%2300B95C"></path></g><g filter="url(%23lobe-icons-antigravity-5-_R_0_)"><path d="M-7.608 14.703c3.352 3.424 9.126 3.208 12.896-.483 3.77-3.69 4.108-9.459.756-12.883C2.69-2.087-3.083-1.871-6.853 1.82c-3.77 3.69-4.108 9.458-.755 12.883z" fill="%2300B95C"></path></g><g filter="url(%23lobe-icons-antigravity-6-_R_0_)"><path d="M9.932 27.617c1.04 4.482 5.384 7.303 9.7 6.3 4.316-1.002 6.971-5.448 5.93-9.93-1.04-4.483-5.384-7.304-9.7-6.301-4.316 1.002-6.971 5.448-5.93 9.93z" fill="%233186FF"></path></g><g filter="url(%23lobe-icons-antigravity-7-_R_0_)"><path d="M2.572-8.185C.392-3.329 2.778 2.472 7.9 4.771c5.122 2.3 11.042.227 13.222-4.63 2.18-4.855-.205-10.656-5.327-12.955-5.122-2.3-11.042-.227-13.222 4.63z" fill="%23FBBC04"></path></g><g filter="url(%23lobe-icons-antigravity-8-_R_0_)"><path d="M-3.267 38.686c-5.277-2.072 3.742-19.117 5.984-24.83 2.243-5.712 8.34-8.664 13.616-6.592 5.278 2.071 11.533 13.482 9.29 19.195-2.242 5.713-23.613 14.298-28.89 12.227z" fill="%233186FF"></path></g><g filter="url(%23lobe-icons-antigravity-9-_R_0_)"><path d="M28.71 17.471c-1.413 1.649-5.1.808-8.236-1.878-3.135-2.687-4.531-6.201-3.118-7.85 1.412-1.649 5.1-.808 8.235 1.878s4.532 6.2 3.119 7.85z" fill="%23749BFF"></path></g><g filter="url(%23lobe-icons-antigravity-10-_R_0_)"><path d="M18.163 9.077c5.81 3.93 12.502 4.19 14.946.577 2.443-3.612-.287-9.727-6.098-13.658-5.81-3.931-12.502-4.19-14.946-.577-2.443 3.612.287 9.727 6.098 13.658z" fill="%23FC413D"></path></g><g filter="url(%23lobe-icons-antigravity-11-_R_0_)"><path d="M-.915 2.684c-1.44 3.473-.97 6.967 1.05 7.804 2.02.837 4.824-1.3 6.264-4.772 1.44-3.473.97-6.967-1.05-7.804-2.02-.837-4.824 1.3-6.264 4.772z" fill="%23FFEE48"></path></g></g><defs><filter color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" height="17.587" id="lobe-icons-antigravity-1-_R_0_" width="19.838" x="-3.288" y="-11.917"><feFlood flood-opacity="0" result="BackgroundImageFix"></feFlood><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend><feGaussianBlur result="effect1_foregroundBlur_977_115" stdDeviation="1.117"></feGaussianBlur></filter><filter color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" height="38.565" id="lobe-icons-antigravity-2-_R_0_" width="38.9" x="4.251" y="-13.493"><feFlood flood-opacity="0" result="BackgroundImageFix"></feFlood><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend><feGaussianBlur result="effect1_foregroundBlur_977_115" stdDeviation="5.4"></feGaussianBlur></filter><filter color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" height="36.517" id="lobe-icons-antigravity-3-_R_0_" width="40.955" x="-21.889" y="-10.592"><feFlood flood-opacity="0" result="BackgroundImageFix"></feFlood><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend><feGaussianBlur result="effect1_foregroundBlur_977_115" stdDeviation="4.591"></feGaussianBlur></filter><filter color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" height="36.517" id="lobe-icons-antigravity-4-_R_0_" width="40.955" x="-21.889" y="-10.592"><feFlood flood-opacity="0" result="BackgroundImageFix"></feFlood><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend><feGaussianBlur result="effect1_foregroundBlur_977_115" stdDeviation="4.591"></feGaussianBlur></filter><filter color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" height="36.595" id="lobe-icons-antigravity-5-_R_0_" width="36.632" x="-19.099" y="-10.278"><feFlood flood-opacity="0" result="BackgroundImageFix"></feFlood><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend><feGaussianBlur result="effect1_foregroundBlur_977_115" stdDeviation="4.591"></feGaussianBlur></filter><filter color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" height="34.087" id="lobe-icons-antigravity-6-_R_0_" width="33.533" x=".981" y="8.758"><feFlood flood-opacity="0" result="BackgroundImageFix"></feFlood><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend><feGaussianBlur result="effect1_foregroundBlur_977_115" stdDeviation="4.363"></feGaussianBlur></filter><filter color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" height="35.276" id="lobe-icons-antigravity-7-_R_0_" width="35.978" x="-6.143" y="-21.659"><feFlood flood-opacity="0" result="BackgroundImageFix"></feFlood><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend><feGaussianBlur result="effect1_foregroundBlur_977_115" stdDeviation="3.954"></feGaussianBlur></filter><filter color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" height="46.523" id="lobe-icons-antigravity-8-_R_0_" width="45.114" x="-11.96" y="-.46"><feFlood flood-opacity="0" result="BackgroundImageFix"></feFlood><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend><feGaussianBlur result="effect1_foregroundBlur_977_115" stdDeviation="3.531"></feGaussianBlur></filter><filter color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" height="24.054" id="lobe-icons-antigravity-9-_R_0_" width="25.094" x="10.485" y=".58"><feFlood flood-opacity="0" result="BackgroundImageFix"></feFlood><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend><feGaussianBlur result="effect1_foregroundBlur_977_115" stdDeviation="3.159"></feGaussianBlur></filter><filter color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" height="30.007" id="lobe-icons-antigravity-10-_R_0_" width="33.508" x="5.833" y="-12.467"><feFlood flood-opacity="0" result="BackgroundImageFix"></feFlood><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend><feGaussianBlur result="effect1_foregroundBlur_977_115" stdDeviation="2.669"></feGaussianBlur></filter><filter color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" height="26.151" id="lobe-icons-antigravity-11-_R_0_" width="22.194" x="-8.355" y="-8.876"><feFlood flood-opacity="0" result="BackgroundImageFix"></feFlood><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend><feGaussianBlur result="effect1_foregroundBlur_977_115" stdDeviation="3.303"></feGaussianBlur></filter></defs></svg>';

// src/provider-logos/copilot-color.svg
var copilot_color_default = 'data:image/svg+xml,<svg height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Copilot</title><path d="M16.295 5.29l-0.242 0.986h-2.32c-1.721 0-3.22 1.197-3.638 2.902l-2.101 8.593H3.798c-2.44 0-4.229-2.342-3.637-4.761l2.106-8.612c0.557-2.274 2.556-3.87 4.85-3.87h5.54c2.44 0 4.23 2.343 3.638 4.761" fill="url(%23lobe-icons-copilot-0-_R_0_)"></path><path d="M16.295 5.29l-0.242 0.986h-2.32c-1.721 0-3.22 1.197-3.638 2.902l-2.101 8.593H3.798c-2.44 0-4.229-2.342-3.637-4.761l2.106-8.612c0.557-2.274 2.556-3.87 4.85-3.87h5.54c2.44 0 4.23 2.343 3.638 4.761" fill="url(%23lobe-icons-copilot-1-_R_0_)"></path><path d="M7.752 18.758l0.242-0.986h2.321c1.72 0 3.22-1.197 3.637-2.903l2.102-8.593h4.196c2.439 0 4.228 2.343 3.637 4.762l-2.107 8.611c-0.556 2.274-2.555 3.87-4.85 3.87h-5.54c-2.44 0-4.229-2.342-3.638-4.761" fill="url(%23lobe-icons-copilot-2-_R_0_)"></path><path d="M7.752 18.758l0.242-0.986h2.321c1.72 0 3.22-1.197 3.637-2.903l2.102-8.593h4.196c2.439 0 4.228 2.343 3.637 4.762l-2.107 8.611c-0.556 2.274-2.555 3.87-4.85 3.87h-5.54c-2.44 0-4.229-2.342-3.638-4.761" fill="url(%23lobe-icons-copilot-3-_R_0_)"></path><defs><radialGradient cx="0" cy="0" gradientTransform="matrix(-9.77133 19.8405 38.9403 15.7727 12.674 0.587)" gradientUnits="userSpaceOnUse" id="lobe-icons-copilot-0-_R_0_" r="1"><stop offset=".25" stop-color="%23109df2"></stop><stop offset=".72" stop-color="%23aad445"></stop><stop offset=".97" stop-color="%23ffd400"></stop></radialGradient><radialGradient cx="0" cy="0" gradientTransform="matrix(-9.94414 20.7959 24.6537 12.5336 21.948 4.756)" gradientUnits="userSpaceOnUse" id="lobe-icons-copilot-2-_R_0_" r="1"><stop offset=".07" stop-color="%238c48ff"></stop><stop offset=".5" stop-color="%23f2598a"></stop><stop offset=".9" stop-color="%23ffb152"></stop></radialGradient><linearGradient gradientUnits="userSpaceOnUse" id="lobe-icons-copilot-1-_R_0_" x1="8.275" x2="8.177" y1="0.534" y2="17.776"><stop stop-color="%233dcbff"></stop><stop offset=".25" stop-color="%230588f7" stop-opacity="0"></stop></linearGradient><linearGradient gradientUnits="userSpaceOnUse" id="lobe-icons-copilot-3-_R_0_" x1="15.839" x2="15.829" y1="5.211" y2="9.907"><stop offset=".06" stop-color="%23f8adfa"></stop><stop offset=".71" stop-color="%23a86edd" stop-opacity="0"></stop></linearGradient></defs></svg>';

// src/provider-logos/deepseek-color.svg
var deepseek_color_default = 'data:image/svg+xml,<svg height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>DeepSeek</title><path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" fill="%234D6BFE"></path></svg>';

// src/provider-logos/gemini-color.svg
var gemini_color_default = 'data:image/svg+xml,<svg height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Gemini</title><path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z" fill="%233186FF"></path><path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z" fill="url(%23lobe-icons-gemini-0-_R_0_)"></path><path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z" fill="url(%23lobe-icons-gemini-1-_R_0_)"></path><path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z" fill="url(%23lobe-icons-gemini-2-_R_0_)"></path><defs><linearGradient gradientUnits="userSpaceOnUse" id="lobe-icons-gemini-0-_R_0_" x1="7" x2="11" y1="15.5" y2="12"><stop stop-color="%2308B962"></stop><stop offset="1" stop-color="%2308B962" stop-opacity="0"></stop></linearGradient><linearGradient gradientUnits="userSpaceOnUse" id="lobe-icons-gemini-1-_R_0_" x1="8" x2="11.5" y1="5.5" y2="11"><stop stop-color="%23F94543"></stop><stop offset="1" stop-color="%23F94543" stop-opacity="0"></stop></linearGradient><linearGradient gradientUnits="userSpaceOnUse" id="lobe-icons-gemini-2-_R_0_" x1="3.5" x2="17.5" y1="13.5" y2="12"><stop stop-color="%23FABC12"></stop><stop offset=".46" stop-color="%23FABC12" stop-opacity="0"></stop></linearGradient></defs></svg>';

// src/provider-logos/grok.svg
var grok_default = 'data:image/svg+xml,<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Grok</title><path d="M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815"></path></svg>';

// src/provider-logos/minimax-color.svg
var minimax_color_default = 'data:image/svg+xml,<svg height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Minimax</title><defs><linearGradient id="lobe-icons-minimax-_R_0_" x1="0%" x2="100.182%" y1="50.057%" y2="50.057%"><stop offset="0%" stop-color="%23E2167E"></stop><stop offset="100%" stop-color="%23FE603C"></stop></linearGradient></defs><path d="M16.278 2c1.156 0 2.093.927 2.093 2.07v12.501a.74.74 0 00.744.709.74.74 0 00.743-.709V9.099a2.06 2.06 0 012.071-2.049A2.06 2.06 0 0124 9.1v6.561a.649.649 0 01-.652.645.649.649 0 01-.653-.645V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v7.472a2.037 2.037 0 01-2.048 2.026 2.037 2.037 0 01-2.048-2.026v-12.5a.785.785 0 00-.788-.753.785.785 0 00-.789.752l-.001 15.904A2.037 2.037 0 0113.441 22a2.037 2.037 0 01-2.048-2.026V18.04c0-.356.292-.645.652-.645.36 0 .652.289.652.645v1.934c0 .263.142.506.372.638.23.131.514.131.744 0a.734.734 0 00.372-.638V4.07c0-1.143.937-2.07 2.093-2.07zm-5.674 0c1.156 0 2.093.927 2.093 2.07v11.523a.648.648 0 01-.652.645.648.648 0 01-.652-.645V4.07a.785.785 0 00-.789-.78.785.785 0 00-.789.78v14.013a2.06 2.06 0 01-2.07 2.048 2.06 2.06 0 01-2.071-2.048V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v3.8a2.06 2.06 0 01-2.071 2.049A2.06 2.06 0 010 12.9v-1.378c0-.357.292-.646.652-.646.36 0 .653.29.653.646V12.9c0 .418.343.757.766.757s.766-.339.766-.757V9.099a2.06 2.06 0 012.07-2.048 2.06 2.06 0 012.071 2.048v8.984c0 .419.343.758.767.758.423 0 .766-.339.766-.758V4.07c0-1.143.937-2.07 2.093-2.07z" fill="url(%23lobe-icons-minimax-_R_0_)" fill-rule="nonzero"></path></svg>';

// src/provider-logos/openai.svg
var openai_default = 'data:image/svg+xml,<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>OpenAI</title><path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z"></path></svg>';

// src/provider-logos/opencode.svg
var opencode_default = 'data:image/svg+xml,<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>opencode</title><path d="M16 6H8v12h8V6zm4 16H4V2h16v20z"></path></svg>';

// src/provider-logos/openrouter-color.svg
var openrouter_color_default = 'data:image/svg+xml,<svg height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>OpenRouter</title><path d="M18.654 3.87a5.087 5.087 0 110 10.174L23.7 19.09c.64.641.187 1.737-.72 1.737H8.48a8.479 8.479 0 010-16.958h10.175zM8.479 7.26a5.087 5.087 0 100 10.176 5.087 5.087 0 000-10.175z" fill="%23C8FF00"></path></svg>';

// src/provider-logos/qoder-color.svg
var qoder_color_default = 'data:image/svg+xml,<svg fill="currentColor" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Qoder</title><path d="M23.376 14.458v-4.056c0-2.304-1.003-4.154-2.748-5.075L11.612.574l-.046.086-.045.086c1.68.886 2.644 2.673 2.644 4.902v4.056a7.928 7.928 0 01-.014.454l-.005.061c-.005.081-.01.164-.018.245a4.897 4.897 0 01-.011.1l-.01.076c-.008.068-.015.135-.025.203l-.018.113-.01.058a9.99 9.99 0 01-.098.513l-.007.03a7.209 7.209 0 01-.074.294l-.024.086c-.027.099-.056.197-.087.296l-.027.085a9.592 9.592 0 01-.111.323l-.033.085-.018.046c-.032.082-.064.166-.098.248-.019.048-.04.096-.061.145l-.007.017a6 6 0 01-.084.187c-.024.056-.05.11-.077.165-.03.061-.058.122-.089.182a9.423 9.423 0 01-.176.332c-.03.056-.062.111-.094.167-.031.053-.062.108-.095.16-.033.055-.066.11-.101.164-.033.053-.065.104-.1.155-.034.055-.07.107-.111.169l-.099.144a15.193 15.193 0 01-.34.457c-.04.05-.08.102-.121.151l-.107.128-.007.008a6.987 6.987 0 01-.262.298l-.149.16-.116.12a9.562 9.562 0 01-.204.198l-.03.03-.072.069a9.05 9.05 0 01-.263.235l-.025.022-.029.026-.042.035a11.7 11.7 0 01-.22.18l-.07.055-.018.013a8.904 8.904 0 01-.194.146c-.029.02-.057.042-.086.063a7.7 7.7 0 01-.22.152l-.057.04a8.865 8.865 0 01-.293.185l-.062.037a10.424 10.424 0 01-.307.173l-.037.02-.196.103-.108.052-.012.006a6.196 6.196 0 01-.315.143c-.065.028-.13.054-.196.08l-.035.014-.086.034c-.07.026-.143.05-.215.075l-.039.014-.064.023a8.056 8.056 0 01-.323.097l-.63.173a7.285 7.285 0 01-.33.08l-.07.015c-.053.012-.104.023-.157.032l-.065.011-.085.015a2.332 2.332 0 01-.194.027l-.085.01a4.715 4.715 0 01-.16.018l-.034.003a4.861 4.861 0 01-.246.016h-.033a2.714 2.714 0 01-.155.005h-.106a3.384 3.384 0 01-.225-.007H4.86l-.15-.012-.066-.006a5.586 5.586 0 01-.187-.02l-.04-.005a5.14 5.14 0 01-.219-.035l-.054-.01a6.943 6.943 0 01-.347-.082l-.03-.008-.038-.01a5.034 5.034 0 01-.269-.086l-.063-.023a4.216 4.216 0 01-.188-.073l-.071-.031-.016-.007a4.959 4.959 0 01-.16-.074l-.026-.013a.164.164 0 00-.014-.007l-.671-.351.486.486h.016l8.995 4.742.093.048.03.014.02.01c.056.026.111.052.169.076l.016.008.073.032.195.076.022.008a.718.718 0 01.03.012l.014.004a4.693 4.693 0 00.323.1l.027.007c.073.02.147.038.22.055l.018.004.027.006.066.013.088.016c.075.014.15.026.226.038l.042.004c.064.009.128.016.193.022l.126.012.06.003.05.002.098.005c.046.002.094.002.14.003h.12c.05 0 .1-.002.161-.005h.033l.07-.004a6.17 6.17 0 00.184-.014l.033-.003a.753.753 0 00.058-.005l.108-.012.081-.01.08-.01.129-.021.082-.014.071-.012c.054-.01.107-.021.16-.033l.066-.013.059-.013c.096-.022.192-.046.287-.073l.63-.172a7.354 7.354 0 00.397-.122l.04-.015c.075-.025.149-.051.222-.078.032-.011.062-.024.093-.037l.03-.012c.067-.027.135-.054.2-.082l.128-.056.195-.09.021-.01.102-.05c.068-.034.135-.069.202-.105l.037-.02.073-.038c.08-.044.16-.092.24-.139l.026-.015a8.086 8.086 0 00.322-.2l.065-.045 1.98.902a1.748 1.748 0 002.472-1.59v-7.33l.004.004z" fill="%232ADB5C"></path><path d="M11.617.576a3.904 3.904 0 00-.093-.047c-.016-.009-.033-.016-.05-.024a5.854 5.854 0 00-.166-.077l-.09-.04a4.094 4.094 0 00-.194-.074c-.017-.006-.035-.015-.053-.02l-.013-.005a5.18 5.18 0 00-.277-.088l-.07-.019a4.034 4.034 0 00-.219-.053c-.015-.003-.03-.008-.044-.012L10.253.1l-.057-.011a5.177 5.177 0 00-.225-.036L9.928.047a5.972 5.972 0 00-.191-.022L9.669.02a1.33 1.33 0 00-.058-.005L9.515.009a4.058 4.058 0 00-.111-.005C9.354 0 9.304 0 9.254 0h-.109c-.052 0-.106.004-.16.004L8.884.01A5.32 5.32 0 008.7.022l-.083.006h-.008c-.05.005-.1.013-.15.019l-.12.014c-.056.008-.112.018-.169.028-.037.006-.074.011-.11.018a7.054 7.054 0 00-.572.133l-.63.172c-.111.031-.22.064-.33.1-.037.011-.072.025-.108.037a12.91 12.91 0 00-.345.126c-.067.027-.133.054-.2.083l-.128.055a11.916 11.916 0 00-.318.15 7.376 7.376 0 00-.311.163c-.082.045-.16.092-.24.14a9.424 9.424 0 00-.35.218l-.016.01-.06.04a9.242 9.242 0 00-.51.37 12.54 12.54 0 00-.315.254l-.043.034-.01.007-.045.041c-.09.078-.18.158-.268.24l-.106.101c-.07.067-.139.135-.207.204l-.056.054-.063.067-.153.164-.12.133-.148.17c-.024.03-.049.057-.073.086l-.043.053a5.96 5.96 0 00-.123.155l-.118.151c-.04.053-.08.106-.118.16l-.075.101-.038.056-.107.155-.11.164a9.91 9.91 0 00-.168.265c-.012.02-.023.043-.037.063a12.43 12.43 0 00-.192.335l-.09.168c-.019.034-.04.07-.057.105-.011.022-.02.043-.032.065l-.092.188-.08.167a19.15 19.15 0 00-.083.192c-.017.038-.035.076-.05.115-.008.016-.014.034-.021.051-.035.083-.067.167-.1.253l-.051.134c-.04.11-.077.22-.113.33l-.02.057c0 .002 0 .005-.002.007l-.008.026c-.032.1-.06.2-.09.301l-.023.089c-.027.1-.052.2-.075.301l-.007.03a7.63 7.63 0 00-.057.267l-.008.048c-.015.074-.026.148-.038.223L.082 8.4c-.011.078-.02.156-.029.234-.006.051-.013.103-.017.154a6.57 6.57 0 00-.02.26c-.003.044-.007.086-.009.13-.004.128-.007.257-.007.386v4.056c0 1.478.42 2.741 1.138 3.692A4.75 4.75 0 002.73 18.67l9.015 4.753c-1.656-.874-2.728-2.685-2.73-5.051v-4.056c0-.13.004-.26.01-.39.002-.043.006-.085.01-.128.005-.088.01-.174.019-.261l.017-.155c.01-.077.018-.155.029-.234l.026-.164c.013-.074.025-.15.039-.223.02-.105.04-.21.064-.313l.008-.031c.023-.1.048-.201.075-.301l.023-.088c.028-.1.058-.202.09-.302l.008-.025.021-.063c.036-.11.073-.22.113-.33l.052-.134c.031-.085.065-.169.1-.253.022-.056.047-.111.07-.166a13.856 13.856 0 01.164-.358c.03-.063.06-.126.092-.188l.088-.172a9.22 9.22 0 01.187-.338l.096-.164c.034-.057.069-.112.104-.168l.1-.159a10.49 10.49 0 01.567-.786l.123-.155.116-.139c.05-.057.098-.115.148-.171a14.092 14.092 0 01.272-.297 9.706 9.706 0 01.432-.425c.088-.083.177-.163.268-.241l.054-.048a10.08 10.08 0 01.553-.435l.092-.068c.075-.053.15-.105.226-.156.019-.013.038-.028.06-.04a9.18 9.18 0 01.362-.227c.08-.047.16-.094.241-.139l.11-.058a7.643 7.643 0 01.521-.256l.126-.056a7.509 7.509 0 01.546-.208l.107-.037c.11-.036.22-.069.33-.1l.63-.172c.095-.026.191-.05.287-.072l.097-.02c.062-.014.125-.029.187-.04l.114-.018c.055-.01.11-.02.166-.028.04-.006.08-.01.12-.014.053-.007.105-.014.157-.019l.083-.006c.061-.005.123-.01.184-.013.034-.003.067-.003.101-.004l.16-.006h.11a3.187 3.187 0 01.261.008l.153.01.067.007c.064.006.128.013.192.022l.043.005a5.232 5.232 0 01.281.047l.141.03c.073.016.146.035.218.053l.07.019c.094.026.187.055.278.087l.067.025a4.326 4.326 0 01.449.19l.143.072L11.617.576z"></path></svg>';

// src/provider-logos/siliconcloud-color.svg
var siliconcloud_color_default = 'data:image/svg+xml,<svg height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>SiliconCloud</title><path clip-rule="evenodd" d="M22.956 6.521H12.522c-.577 0-1.044.468-1.044 1.044v3.13c0 .577-.466 1.044-1.043 1.044H1.044c-.577 0-1.044.467-1.044 1.044v4.174C0 17.533.467 18 1.044 18h10.434c.577 0 1.044-.467 1.044-1.043v-3.13c0-.578.466-1.044 1.043-1.044h9.391c.577 0 1.044-.467 1.044-1.044V7.565c0-.576-.467-1.044-1.044-1.044z" fill="%236E29F6" fill-rule="evenodd"></path></svg>';

// src/provider-logos/workbuddy-color.svg
var workbuddy_color_default = 'data:image/svg+xml,<svg height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>WorkBuddy</title><g clip-path="url(%23lobe-icons-work-buddy-0-_R_0_)"><mask height="24" id="lobe-icons-work-buddy-1-_R_0_" maskUnits="userSpaceOnUse" style="mask-type:luminance" width="24" x="0" y="0"><path d="M18.821 0H5.179A5.18 5.18 0 0 0 0 5.179v13.642A5.18 5.18 0 0 0 5.179 24h13.642A5.18 5.18 0 0 0 24 18.821V5.179A5.18 5.18 0 0 0 18.821 0" fill="%23fff"></path></mask><g mask="url(%23lobe-icons-work-buddy-1-_R_0_)"><path d="M18.821 0H5.179A5.18 5.18 0 0 0 0 5.179v13.642A5.18 5.18 0 0 0 5.179 24h13.642A5.18 5.18 0 0 0 24 18.821V5.179A5.18 5.18 0 0 0 18.821 0" fill="url(%23lobe-icons-work-buddy-2-_R_0_)"></path><g filter="url(%23lobe-icons-work-buddy-3-_R_0_)"><path d="M18.804 33.894a7.722 7.722 0 1 0 0-15.445 7.722 7.722 0 0 0 0 15.445" fill="%23ffe355" fill-opacity=".49"></path></g><path d="M18.456 2.031c.235-.21.25-.219.422-.23.28-.02.535.115.971.512 1.019.925 2.437 2.827 3.318 4.452l.34.63.482.24c.464.235 1.226.715 1.544.973.144.12.165.122.315.064.675-.263 1.642.086 2.495.904.768.736 1.504 1.994 1.786 3.044.041.17.096.533.116.803.064.95-.24 1.708-.827 2.052-.12.069-.128.088-.125.386.027 1.423-.356 2.842-1.126 4.227-.87 1.555-2.418 3.163-4.513 4.679-1.126.819-3.788 2.37-4.991 2.915-2.884 1.298-5.196 1.795-7.204 1.55-1.197-.146-2.553-.613-3.355-1.156-.211-.146-.245-.155-.406-.109-.859.247-1.983-.26-2.938-1.32-.381-.424-.996-1.465-1.196-2.022-.461-1.303-.37-2.48.245-3.182.159-.181.164-.189.129-.493a12 12 0 0 1-.057-1.71l.02-.445-.666-1.18c-1.033-1.838-1.69-3.381-1.943-4.56-.133-.647-.125-.934.039-1.146.1-.128.428-.261.823-.335.994-.174 3.162-.016 5.575.41l.25.044.551-.488c.914-.81 1.522-1.263 2.642-1.962 1.166-.73 2.483-1.33 3.967-1.806l.475-.152.262-.687c.937-2.473 1.896-4.295 2.58-4.902m-7.845 12.67c-1.059.61-1.588.916-1.977 1.259a5.21 5.21 0 0 0-1.494 5.57c.165.491.47 1.02 1.082 2.08.61 1.058.917 1.587 1.26 1.976a5.21 5.21 0 0 0 5.571 1.493c.491-.165 1.02-.471 2.079-1.082l6.09-3.516c1.058-.611 1.587-.916 1.976-1.259a5.21 5.21 0 0 0 1.492-5.572c-.165-.491-.47-1.02-1.082-2.079-.611-1.058-.916-1.588-1.259-1.976a5.21 5.21 0 0 0-5.571-1.493c-.491.165-1.02.47-2.08 1.082z" fill="url(%23lobe-icons-work-buddy-4-_R_0_)"></path><path d="M13.882 18.795a1.203 1.203 0 0 0-2.083 1.203l1.295 2.243a1.203 1.203 0 1 0 2.083-1.203zm6.49-3.747a1.203 1.203 0 1 0-2.083 1.203l1.295 2.243a1.203 1.203 0 0 0 2.083-1.203z" fill="%23fff"></path></g></g><defs><linearGradient gradientUnits="userSpaceOnUse" id="lobe-icons-work-buddy-2-_R_0_" x1="12" x2="12" y1="0" y2="24"><stop stop-color="%230ec8a9"></stop><stop offset="1" stop-color="%2301c886"></stop></linearGradient><linearGradient gradientUnits="userSpaceOnUse" id="lobe-icons-work-buddy-4-_R_0_" x1="10.098" x2="21.325" y1="6.802" y2="26.248"><stop stop-color="%23fff" stop-opacity=".8"></stop><stop offset=".438" stop-color="%23fff"></stop></linearGradient><clipPath id="lobe-icons-work-buddy-0-_R_0_"><path d="M0 0h24v24H0z" fill="%23fff"></path></clipPath><filter color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse" height="37.445" id="lobe-icons-work-buddy-3-_R_0_" width="37.446" x=".082" y="7.449"><feFlood flood-opacity="0" result="BackgroundImageFix"></feFlood><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend><feGaussianBlur result="effect1_foregroundBlur_726_24" stdDeviation="5.5"></feGaussianBlur></filter></defs></svg>';

// src/ModelBrand.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var logos = /* @__PURE__ */ new Map([
  ["codex", openai_default],
  ["deepseek-account", deepseek_color_default],
  ["deepseek-official", deepseek_color_default],
  ["grok", grok_default],
  ["local-antigravity", antigravity_color_default],
  ["local-codex-cli", openai_default],
  ["local-copilot-cli", copilot_color_default],
  ["local-gemini-cli", gemini_color_default],
  ["local-grok-cli", grok_default],
  ["local-opencode", opencode_default],
  ["minimax-api", minimax_color_default],
  ["openai", openai_default],
  ["opencode-go", opencode_default],
  ["openrouter", openrouter_color_default],
  ["qoder", qoder_color_default],
  ["qoder-global", qoder_color_default],
  ["siliconflow", siliconcloud_color_default],
  ["workbuddy", workbuddy_color_default],
  ["workbuddy-global", workbuddy_color_default]
]);
var monochrome = /* @__PURE__ */ new Set([grok_default, openai_default, opencode_default]);
function ModelBrand({ override: Override, ...props }) {
  const logo = logos.get(props.provider);
  if (Override === null && logo === void 0) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: ModelSelect_default.brand, "aria-hidden": "true", "data-model-brand": props.provider, children: Override !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Override, { ...props }) : logo !== void 0 && (monochrome.has(logo) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: ModelSelect_default.brandMask, style: { width: props.size, height: props.size, maskImage: `url("${logo.replaceAll('"', "%22")}")` } }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: logo, alt: "", width: props.size, height: props.size })) });
}

// src/ModelSelect.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var EMPTY_RECENTS = { routes: [], loading: false, unavailable: false };
var noSubscribe = () => () => {
};
var emptyRecents = () => EMPTY_RECENTS;
var EMPTY_BRAND = { component: null };
var noBrand = () => EMPTY_BRAND;
function ModelSelect({ locked, available, directory, load, select, t, loadSpeed, setSpeed, pickerOnly = false, embedded = false, dialog = false, onOpenChange, recents, brands, label, manage, saving = false, independent = false, recentText = (key) => recentLocales.zh[key] }) {
  const { component: Brand } = (0, import_react.useSyncExternalStore)(brands?.subscribe ?? noSubscribe, brands?.getSnapshot ?? noBrand);
  const recentState = (0, import_react.useSyncExternalStore)(recents?.subscribe ?? noSubscribe, recents?.getSnapshot ?? emptyRecents);
  const state = (0, import_react.useSyncExternalStore)(
    (fn) => directory.subscribe(fn),
    () => directory.getSnapshot()
  );
  const [open, setOpen] = (0, import_react.useState)(false);
  const [menuSide, setMenuSide] = (0, import_react.useState)("above");
  const [menuHeight, setMenuHeight] = (0, import_react.useState)(360);
  (0, import_react.useEffect)(() => {
    onOpenChange?.(open);
  }, [open, onOpenChange]);
  const dragging = (0, import_react.useRef)(false);
  const [effortDraft, setEffortDraft] = (0, import_react.useState)(null);
  const [pane, setPane] = (0, import_react.useState)("root");
  const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
  const [browsedProvider, setBrowsedProvider] = (0, import_react.useState)();
  const [speed, updateSpeed] = (0, import_react.useState)(null);
  const [speedBusy, setSpeedBusy] = (0, import_react.useState)(false);
  const speedRef = (0, import_react.useRef)(loadSpeed);
  speedRef.current = loadSpeed;
  (0, import_react.useEffect)(() => {
    if (speedRef.current === void 0) return;
    let cancelled = false;
    updateSpeed(null);
    void speedRef.current().then((value) => {
      if (!cancelled) updateSpeed(value);
    }, () => {
      if (!cancelled) updateSpeed(null);
    });
    return () => {
      cancelled = true;
    };
  }, [open, state.current?.provider, state.current?.model]);
  const lastActionRef = (0, import_react.useRef)("load");
  const [toast, setToast] = (0, import_react.useState)(null);
  const toastSeq = (0, import_react.useRef)(0);
  const rootRef = (0, import_react.useRef)(null);
  const triggerRef = (0, import_react.useRef)(null);
  const menuRef = (0, import_react.useRef)(null);
  const floating = !dialog && !embedded;
  const [position, setPosition] = (0, import_react.useState)(null);
  (0, import_react.useLayoutEffect)(() => {
    const anchor = triggerRef.current, panel = menuRef.current;
    if (!available || !open || !floating || !anchor || !panel) {
      setPosition(null);
      return;
    }
    let active = true, revision = 0;
    const update = () => {
      const rect = anchor.getBoundingClientRect();
      const above = rect.top - 24, below = window.innerHeight - rect.bottom - 24;
      const side = below > above ? "below" : "above";
      setMenuSide(side);
      setMenuHeight(Math.max(0, Math.min(360, Math.max(above, below))));
      const request = ++revision;
      void computePosition2(anchor, panel, {
        strategy: "fixed",
        placement: side === "above" ? "top-end" : "bottom-end",
        middleware: [offset2(8), shift2({ padding: 16, crossAxis: true })]
      }).then(({ x, y }) => {
        if (active && request === revision) setPosition({ left: x, top: y });
      });
    };
    const cleanup = autoUpdate(anchor, panel, update, {
      elementResize: typeof ResizeObserver !== "undefined",
      layoutShift: typeof IntersectionObserver !== "undefined",
      animationFrame: false
    });
    return () => {
      active = false;
      cleanup();
    };
  }, [open, floating, available]);
  const modelSearchRef = (0, import_react.useRef)(null);
  const providerListRef = (0, import_react.useRef)(null);
  const modelListRef = (0, import_react.useRef)(null);
  const itemRefs = (0, import_react.useRef)([]);
  const id = (0, import_react.useId)();
  const choices = (0, import_react.useMemo)(() => state.groups.flatMap((group) => group.models.map((model) => ({
    group,
    model,
    selection: {
      provider: group.id,
      model: model.id,
      ...model.reasoning?.defaultEffort === void 0 ? {} : { reasoningEffort: model.reasoning.defaultEffort }
    }
  }))), [state.groups]);
  const selectedIndex = state.current === null ? -1 : choices.findIndex((c) => c.selection.provider === state.current?.provider && c.selection.model === state.current.model);
  const currentChoice = choices[selectedIndex];
  const recentChoices = (0, import_react.useMemo)(() => {
    const catalog = new Map(choices.map((choice) => [routeKey(choice.selection), choice]));
    return recentState.routes.flatMap((route) => {
      const choice = catalog.get(routeKey(route));
      return choice ? [choice] : [];
    }).slice(0, 6);
  }, [choices, recentState.routes]);
  const deferredSearchQuery = (0, import_react.useDeferredValue)(searchQuery.trim().toLocaleLowerCase());
  const filteredGroups = (0, import_react.useMemo)(() => {
    if (deferredSearchQuery === "") return state.groups;
    return state.groups.flatMap((group) => {
      const providerMatches = `${group.id} ${group.name}`.toLocaleLowerCase().includes(deferredSearchQuery);
      const models = providerMatches ? group.models : group.models.filter((model) => `${model.id} ${model.name}`.toLocaleLowerCase().includes(deferredSearchQuery));
      return models.length === 0 ? [] : [{ ...group, models }];
    });
  }, [deferredSearchQuery, state.groups]);
  const catalogOpen = pane === "all" || pane === "model" && recents === void 0;
  const hasFrequentGroup = dialog && deferredSearchQuery === "" && recentChoices.length > 0;
  const showFrequentGroup = hasFrequentGroup && browsedProvider == null;
  const activeGroup = filteredGroups.find((group) => group.id === (browsedProvider ?? state.current?.provider)) ?? filteredGroups[0];
  const reasoning = currentChoice?.model.reasoning;
  const effectiveEffort = state.current?.reasoningEffort ?? reasoning?.defaultEffort;
  const effortLabel = reasoning === void 0 ? void 0 : effectiveEffort === void 0 ? t("effort.providerDefault") : reasoning.efforts.find((level) => level.id === effectiveEffort)?.name ?? effectiveEffort;
  const effortChoices = (0, import_react.useMemo)(() => reasoning === void 0 ? [] : [
    ...reasoning.defaultEffort === void 0 ? [{ key: "provider-default", effort: void 0, label: t("effort.providerDefault") }] : [],
    ...reasoning.efforts.map((effort) => ({
      key: `effort:${effort.id}`,
      effort: effort.id,
      label: effort.name
    }))
  ], [reasoning, t]);
  const busy = saving || state.status === "selecting";
  const effortIndex = Math.max(0, effortChoices.findIndex((choice) => choice.effort === effectiveEffort));
  const previewEffortLabel = effortDraft === null ? effortLabel : effortChoices[effortDraft]?.label;
  const reload = () => {
    lastActionRef.current = "load";
    load();
  };
  (0, import_react.useLayoutEffect)(() => {
    if (!available || !open || dialog) return;
    const closeOutside = (event) => {
      if (!rootRef.current?.contains(event.target) && !menuRef.current?.contains(event.target)) setOpen(false);
    };
    const place = () => {
      const rect = triggerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const above = rect.top - 24;
      const below = window.innerHeight - rect.bottom - 24;
      setMenuSide(below > above ? "below" : "above");
      setMenuHeight(Math.max(0, Math.min(360, Math.max(above, below))));
    };
    if (!floating) {
      place();
      window.addEventListener("resize", place);
      window.addEventListener("scroll", place, true);
    }
    document.addEventListener("mousedown", closeOutside);
    return () => {
      document.removeEventListener("mousedown", closeOutside);
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open, dialog, floating, available]);
  const positioned = !floating || position !== null;
  (0, import_react.useEffect)(() => {
    if (!positioned) return;
    if (open && (pane === "model" || pane === "all")) modelSearchRef.current?.focus();
    if (open && !dialog && (pane === "root" || pane === "model" && recents !== void 0)) itemRefs.current[0]?.focus();
  }, [open, pane, positioned]);
  (0, import_react.useLayoutEffect)(() => {
    if (open && catalogOpen) providerListRef.current?.querySelector('[aria-current="true"]')?.scrollIntoView?.({ block: "nearest" });
  }, [open, catalogOpen, activeGroup?.id, showFrequentGroup]);
  if (!available) return null;
  const show = () => {
    setPane(dialog ? "all" : pickerOnly ? "model" : "root");
    setSearchQuery("");
    setBrowsedProvider(void 0);
    setOpen(true);
    reload();
    void recents?.refresh();
  };
  const close = (restoreFocus = false) => {
    setOpen(false);
    setPane("root");
    if (restoreFocus) queueMicrotask(() => {
      triggerRef.current?.focus();
    });
  };
  const moveFocus = (offset3, list) => {
    const items = (list ? Array.from(list.querySelectorAll("button")) : itemRefs.current).filter((item) => item !== null && !item.disabled);
    if (items.length === 0) return;
    const active = items.findIndex((item) => item === document.activeElement);
    const next = (Math.max(active, 0) + offset3 + items.length) % items.length;
    items[next]?.focus();
  };
  const onRootKeyDown = (event) => {
    if (dialog && open && event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close(true);
      return;
    }
    if (event.target === modelSearchRef.current) {
      if (event.key === "ArrowDown" && providerListRef.current) {
        event.preventDefault();
        providerListRef.current.querySelector('[aria-current="true"]')?.focus();
      }
      if (event.key === "Escape") {
        event.preventDefault();
        if (pane === "all") setPane("model");
        else if (pickerOnly) close(true);
        else setPane("root");
      }
      return;
    }
    if (event.key === "Escape" && open) {
      event.preventDefault();
      if (pane === "all") setPane("model");
      else if (pane !== "root" && !pickerOnly) setPane("root");
      else close(true);
      return;
    }
    if (!open) return;
    if (event.target.tagName === "INPUT") return;
    const providerList = providerListRef.current;
    const modelList = modelListRef.current;
    const inProviders = providerList?.contains(event.target);
    const inModels = modelList?.contains(event.target);
    if (event.key === "ArrowRight" && inProviders) {
      event.preventDefault();
      const model = modelList?.querySelector('button[aria-checked="true"]:enabled') ?? modelList?.querySelector("button:enabled");
      model?.focus();
      return;
    }
    if (event.key === "ArrowLeft" && inModels) {
      event.preventDefault();
      providerList?.querySelector('[aria-current="true"]')?.focus();
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      moveFocus(event.key === "ArrowDown" ? 1 : -1, (inProviders ? providerList : inModels ? modelList : null) ?? void 0);
    }
  };
  const onBlur = (event) => {
    if (dialog) return;
    if (event.relatedTarget === null || dragging.current) return;
    if (event.relatedTarget instanceof Node && (rootRef.current?.contains(event.relatedTarget) || menuRef.current?.contains(event.relatedTarget))) return;
    close();
  };
  const settleSelection = (accepted) => {
    if (accepted) {
      if (rootRef.current !== null) close(true);
      return;
    }
    const message = directory.getSnapshot().error;
    if (message !== null) {
      toastSeq.current += 1;
      setToast({ seq: toastSeq.current, text: t("error.action", { message }) });
    }
  };
  const choose = (selection) => {
    if (state.current?.provider === selection.provider && state.current.model === selection.model) {
      close(true);
      return;
    }
    lastActionRef.current = "select";
    void select(selection).then((accepted) => {
      if (accepted && !pickerOnly && !independent) recents?.recordChoice(selection);
      settleSelection(accepted);
    });
  };
  const chooseEffort = (effort, keepOpen = false) => {
    if (state.current === null) return;
    if ((independent ? state.current.reasoningEffort : effectiveEffort) === effort) {
      if (!keepOpen) close(true);
      return;
    }
    const selection = {
      provider: state.current.provider,
      model: state.current.model,
      ...effort === void 0 ? {} : { reasoningEffort: effort }
    };
    lastActionRef.current = "select";
    void select(selection).then((accepted) => {
      if (!accepted || !keepOpen) settleSelection(accepted);
    });
  };
  const waiting = state.current === null && state.status === "loading";
  const modelLabel = waiting ? t("trigger.loading") : currentChoice?.model.name ?? (state.current === null ? t("trigger.fallback") : `${state.current.provider}/${state.current.model}`);
  const providerLabel = state.groups.find((group) => group.id === state.current?.provider)?.name ?? state.current?.provider;
  const routeLabel = providerLabel === void 0 ? modelLabel : `${currentChoice?.model.name ?? state.current?.model} \xB7 ${providerLabel}`;
  const triggerLabel = effortLabel === void 0 ? routeLabel : `${routeLabel} \xB7 ${effortLabel}`;
  const triggerAria = waiting ? t("trigger.loading") : state.current === null ? t("trigger.selectAria") : effortLabel === void 0 ? t("trigger.aria", { model: modelLabel }) : t("trigger.ariaEffort", { model: modelLabel, effort: effortLabel });
  itemRefs.current = [];
  let itemIndex = 0;
  const itemRef = () => {
    const at = itemIndex++;
    return (node) => {
      itemRefs.current[at] = node;
    };
  };
  const mark = (group, model, size2 = 16) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ModelBrand, { override: Brand, provider: group.id, providerName: group.name, model: model?.id, name: model?.name, size: size2 });
  const providerRow = (provider, name, active) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "button",
    {
      ref: itemRef(),
      type: "button",
      role: "menuitem",
      className: clsx_default(ModelSelect_default.option, ModelSelect_default.provider),
      "aria-current": active,
      "aria-controls": `${id}-models`,
      title: name,
      onFocus: () => {
        setBrowsedProvider(provider);
      },
      onClick: () => {
        setBrowsedProvider(provider);
      },
      onPointerEnter: (event) => {
        if (event.pointerType === "mouse" && !modelListRef.current?.contains(document.activeElement)) {
          setBrowsedProvider(provider);
        }
      },
      children: [
        provider !== null && mark({ id: provider, name }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: ModelSelect_default.modelName, children: name }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives.IconChevronRightOutlineRegular, {})
      ]
    },
    provider === null ? "frequent" : `provider:${provider}`
  );
  const Surface = dialog ? import_dsh_client_ui_primitives.Modal : import_dsh_client_ui_primitives.MenuSurface;
  const menu = /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    Surface,
    {
      ...dialog ? { open, onClose: () => close(true), title: recentText("title"), closeLabel: recentText("close"), contentClassName: ModelSelect_default.dialogContent } : { id: `${id}-menu`, role: "menu", ref: menuRef },
      className: dialog ? ModelSelect_default.dialog : clsx_default(ModelSelect_default.menu, floating && ModelSelect_default.floating, catalogOpen && ModelSelect_default.catalogMenu),
      style: dialog ? void 0 : { maxHeight: menuHeight, ...floating ? position ?? { visibility: "hidden" } : {} },
      "aria-label": t("menu.aria"),
      "aria-busy": state.status === "loading" || busy,
      children: [
        pane === "root" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: ModelSelect_default.effortCard, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: ModelSelect_default.cardHeading, children: [
            loadSpeed !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: ModelSelect_default.fastButton, disabled: !speed?.visible || speedBusy || locked, "aria-label": speed?.visible ? `\u5FEB\u901F\u6A21\u5F0F\uFF1A${speed.tier === "fast" ? "\u5DF2\u5F00\u542F" : "\u672A\u5F00\u542F"}` : "\u5F53\u524D\u6A21\u578B\u4E0D\u652F\u6301\u5FEB\u901F\u6A21\u5F0F", "aria-pressed": speed?.tier === "fast", title: speed?.visible ? "\u5FEB\u901F\u6A21\u5F0F\uFF08\u6D88\u8017\u66F4\u591A\u7528\u91CF\uFF09" : "\u5F53\u524D\u6A21\u578B\u4E0D\u652F\u6301\u5FEB\u901F\u6A21\u5F0F", onClick: () => {
              if (!speed?.visible || !setSpeed) return;
              setSpeedBusy(true);
              const tier = speed.tier === "fast" ? "standard" : "fast";
              void setSpeed(tier).then((accepted) => {
                if (accepted) updateSpeed({ visible: true, tier });
                else {
                  toastSeq.current += 1;
                  setToast({ seq: toastSeq.current, text: "\u5FEB\u901F\u6A21\u5F0F\u5207\u6362\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5" });
                }
              }).finally(() => setSpeedBusy(false));
            }, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "m13 2-9 12h7l-1 8 10-12h-7l0-8Z" }) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { ref: itemRef(), type: "button", role: "menuitem", "aria-label": `${t("menu.model")} ${modelLabel}`, className: ModelSelect_default.modelHeading, onClick: () => {
              setPane("model");
            }, children: [
              reasoning !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: ModelSelect_default.effortCaption, children: [
                previewEffortLabel,
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives.IconChevronRightOutlineRegular, {})
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: ModelSelect_default.modelCaption, children: [
                modelLabel,
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives.IconChevronRightOutlineRegular, {})
              ] }),
              providerLabel !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: ModelSelect_default.providerCaption, title: providerLabel, children: providerLabel })
            ] }),
            reasoning !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: ModelSelect_default.resetEffort, "aria-label": t("effort.providerDefault"), title: t("effort.providerDefault"), disabled: busy || locked, onClick: () => {
              chooseEffort(independent ? void 0 : reasoning.defaultEffort, true);
            }, children: "\u21BA" })
          ] }),
          reasoning !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: ModelSelect_default.effortTrack, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: ModelSelect_default.effortFill, style: { width: `${effortChoices.length <= 1 ? 0 : (effortDraft ?? effortIndex) / (effortChoices.length - 1) * 100}%` } }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: ModelSelect_default.effortStops, "aria-hidden": "true", children: effortChoices.map((choice) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", {}, choice.key)) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "input",
              {
                type: "range",
                "aria-label": t("menu.effort"),
                "aria-valuetext": previewEffortLabel,
                min: 0,
                max: Math.max(0, effortChoices.length - 1),
                step: 1,
                value: effortDraft ?? effortIndex,
                disabled: busy || locked || effortChoices.length < 2,
                onPointerDown: (event) => {
                  dragging.current = true;
                  event.currentTarget.setPointerCapture?.(event.pointerId);
                },
                onPointerUp: (event) => {
                  if (!dragging.current) return;
                  dragging.current = false;
                  setEffortDraft(null);
                  chooseEffort(effortChoices[Number(event.currentTarget.value)]?.effort, true);
                },
                onPointerCancel: () => {
                  dragging.current = false;
                  setEffortDraft(null);
                },
                onChange: (event) => {
                  const index = Number(event.target.value);
                  if (dragging.current) setEffortDraft(index);
                  else chooseEffort(effortChoices[index]?.effort, true);
                }
              }
            )
          ] })
        ] }),
        pane === "model" && recents !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: clsx_default(ModelSelect_default.groups, "scrollable"), children: [
          recentState.loading && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: ModelSelect_default.status, children: recentText("loading") }),
          recentState.unavailable && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: ModelSelect_default.status, role: "status", children: recentText("unavailable") }),
          recentChoices.map(({ group, model }) => {
            const selected = state.current?.provider === group.id && state.current?.model === model.id;
            return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
              "button",
              {
                ref: itemRef(),
                type: "button",
                role: "menuitemradio",
                "aria-checked": selected,
                className: clsx_default(ModelSelect_default.option, selected && ModelSelect_default.selected),
                title: `${model.name} \xB7 ${group.name}`,
                disabled: busy || locked,
                onClick: () => {
                  choose({ provider: group.id, model: model.id });
                },
                children: [
                  mark(group, model),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: ModelSelect_default.optionCopy, children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: ModelSelect_default.modelName, children: model.name }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: ModelSelect_default.providerCaption, children: group.name })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: ModelSelect_default.check, children: selected ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives.IconCheckOutlineRegular, {}) : null })
                ]
              },
              routeKey({ provider: group.id, model: model.id })
            );
          }),
          !recentState.loading && recentChoices.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: ModelSelect_default.empty, children: recentText("empty") }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { ref: itemRef(), type: "button", role: "menuitem", className: ModelSelect_default.cell, onClick: () => {
            setSearchQuery("");
            setBrowsedProvider(void 0);
            setPane("all");
          }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: ModelSelect_default.cellLabel, children: recentText("more") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives.IconChevronRightOutlineRegular, {})
          ] })
        ] }),
        catalogOpen && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
          pane === "all" && !dialog && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: ModelSelect_default.cell, onClick: () => {
            setPane("model");
          }, children: recentText("back") }),
          state.status === "loading" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: ModelSelect_default.status, children: t("status.loading") }),
          state.error !== null && lastActionRef.current === "load" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: ModelSelect_default.error, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("error.action", { message: state.error }) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: ModelSelect_default.retry, onClick: reload, children: t("retry") })
          ] }),
          state.failures.map((failure) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: ModelSelect_default.warning, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("warning.groupLoad", { name: failure.name, message: failure.message }) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: ModelSelect_default.retry, onClick: reload, children: t("retry") })
          ] }, failure.id)),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            import_dsh_client_ui_primitives.Input,
            {
              ref: modelSearchRef,
              "data-modal-autofocus": dialog || void 0,
              className: ModelSelect_default.search,
              type: "search",
              value: searchQuery,
              placeholder: recentText("search"),
              "aria-label": recentText("search"),
              disabled: busy,
              onChange: (event) => {
                setSearchQuery(event.currentTarget.value);
              }
            }
          ),
          (showFrequentGroup || activeGroup) && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: ModelSelect_default.catalog, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { ref: providerListRef, role: "group", "aria-label": recentText("providers"), className: clsx_default(ModelSelect_default.providers, "scrollable"), children: [
              hasFrequentGroup && providerRow(null, recentText("frequent"), showFrequentGroup),
              filteredGroups.map((group) => providerRow(group.id, group.name, !showFrequentGroup && activeGroup?.id === group.id))
            ] }),
            showFrequentGroup ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("section", { ref: modelListRef, id: `${id}-models`, role: "group", "aria-label": recentText("frequent"), className: clsx_default(ModelSelect_default.groups, "scrollable"), children: recentChoices.map(({ group, model }) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { ref: itemRef(), type: "button", role: "menuitemradio", "aria-checked": state.current?.provider === group.id && state.current?.model === model.id, className: ModelSelect_default.option, disabled: busy || locked, onClick: () => choose({ provider: group.id, model: model.id }), children: [
              mark(group, model),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: ModelSelect_default.optionCopy, children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: ModelSelect_default.modelName, children: model.name }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: ModelSelect_default.providerCaption, children: group.name })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: ModelSelect_default.check, children: state.current?.provider === group.id && state.current?.model === model.id ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives.IconCheckOutlineRegular, {}) : null })
            ] }, routeKey({ provider: group.id, model: model.id }))) }) : activeGroup && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("section", { ref: modelListRef, id: `${id}-models`, role: "group", "aria-label": activeGroup.name, className: clsx_default(ModelSelect_default.groups, "scrollable"), children: activeGroup.models.map((model) => {
              const selected = state.current?.provider === activeGroup.id && state.current.model === model.id;
              return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                "button",
                {
                  ref: itemRef(),
                  type: "button",
                  role: "menuitemradio",
                  "aria-checked": selected,
                  className: clsx_default(ModelSelect_default.option, selected && ModelSelect_default.selected),
                  title: model.name,
                  disabled: busy || locked,
                  onClick: () => {
                    choose({ provider: activeGroup.id, model: model.id });
                  },
                  children: [
                    mark(activeGroup, model),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: ModelSelect_default.optionCopy, children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: ModelSelect_default.modelName, children: model.name }),
                      independent && !pickerOnly && model.description && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: ModelSelect_default.providerCaption, children: model.description })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: ModelSelect_default.check, children: selected ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives.IconCheckOutlineRegular, {}) : null })
                  ]
                },
                model.id
              );
            }) }, activeGroup.id)
          ] }),
          state.status === "ready" && choices.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: ModelSelect_default.empty, children: t("empty.models") }),
          state.status === "ready" && choices.length > 0 && filteredGroups.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: ModelSelect_default.empty, role: "status", children: recentText("noMatch") }),
          manage && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { ref: itemRef(), type: "button", role: "menuitem", className: ModelSelect_default.cell, onClick: () => {
            close();
            manage.open();
          }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: ModelSelect_default.cellLabel, children: manage.label }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives.IconChevronRightOutlineRegular, {})
          ] })
        ] })
      ]
    }
  );
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { ref: rootRef, className: clsx_default(ModelSelect_default.root, pickerOnly && ModelSelect_default.settingsPicker, embedded && ModelSelect_default.embedded), "data-menu-side": menuSide, onKeyDown: onRootKeyDown, onBlur, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
      "button",
      {
        ref: triggerRef,
        type: "button",
        className: clsx_default(ModelSelect_default.trigger, label !== void 0 && ModelSelect_default.labeledTrigger),
        "aria-label": triggerAria,
        "aria-haspopup": dialog ? "dialog" : "menu",
        "aria-expanded": open,
        "aria-controls": open && !dialog ? `${id}-menu` : void 0,
        title: speed?.visible && speed.tier === "fast" ? `${triggerLabel} \xB7 \u5FEB\u901F\u6A21\u5F0F` : triggerLabel,
        disabled: locked,
        onClick: () => {
          if (open) {
            close();
          } else {
            show();
          }
        },
        children: [
          speed?.visible && speed.tier === "fast" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { className: ModelSelect_default.triggerFast, "data-fast-mode": "true", width: "14", height: "14", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "m13 2-9 12h7l-1 8 10-12h-7V2Z" }) }),
          label !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: ModelSelect_default.triggerPrefix, children: label }),
          state.current !== null && providerLabel !== void 0 && mark({ id: state.current.provider, name: providerLabel }, { id: state.current.model, name: modelLabel }, 14),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: ModelSelect_default.triggerLabel, children: routeLabel }),
          !pickerOnly && effortLabel !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: ModelSelect_default.triggerEffort, children: effortLabel }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives.IconChevronDownOutlineRegular, { className: clsx_default(ModelSelect_default.chevron, open && ModelSelect_default.chevronOpen) })
        ]
      }
    ),
    open && (floating ? (0, import_react_dom.createPortal)(menu, document.body) : menu),
    toast !== null && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      import_dsh_client_ui_primitives.Toast,
      {
        text: toast.text,
        icon: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives.IconWarningOutlineRegular, {}),
        anchor: rootRef.current?.closest("[data-composer-card]") ?? null,
        onDone: () => {
          setToast(null);
        }
      },
      toast.seq
    )
  ] });
}

// src/SettingsModelPicker.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
function SettingsModelPicker({ groups, current, locked, select, t, recents, recentText, brands, label, manage, embedded, dialog, pickerOnly = true, onOpenChange, status = "ready", error = null, failures = [], load = () => {
} }) {
  const [saving, setSaving] = (0, import_react2.useState)(false);
  const directory = (0, import_react2.useMemo)(() => (0, import_dsh_client_store.createSnapshotStore)({
    status,
    error,
    groups,
    failures,
    current,
    routable: true,
    pending: null
  }), []);
  (0, import_react2.useEffect)(() => {
    directory.update((state) => {
      state.groups = groups;
      state.current = current;
      state.status = status;
      state.error = error;
      state.failures = failures;
    });
  }, [directory, groups, current, status, error, failures]);
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
    ModelSelect,
    {
      pickerOnly,
      embedded,
      dialog,
      onOpenChange,
      available: true,
      locked,
      directory,
      load,
      recents,
      recentText,
      brands,
      label,
      manage,
      saving,
      independent: true,
      select: async (selection) => {
        setSaving(true);
        try {
          return await select(selection) !== false;
        } finally {
          setSaving(false);
        }
      },
      t
    }
  );
}

// src/model-picker-service.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
function createModelPickerService(ctx, recents, recentText) {
  const t = ctx.locale.bind("model");
  const brands = (0, import_dsh_client_store2.createSnapshotStore)({ component: null });
  function View({ sessionId, current, locked, select, onOpenChange, full = false }) {
    const directory = (0, import_react3.useMemo)(() => ctx.modelDirectories.directoryFor(sessionId), [sessionId]);
    const state = (0, import_react3.useSyncExternalStore)((listener) => directory.store.subscribe(listener), () => directory.store.getSnapshot());
    (0, import_react3.useEffect)(() => {
      void directory.load().catch(() => {
      });
    }, [directory]);
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      SettingsModelPicker,
      {
        groups: state.groups,
        current,
        locked,
        select,
        recents,
        recentText,
        t,
        brands,
        pickerOnly: !full,
        dialog: !full,
        onOpenChange,
        status: state.status === "loading" ? "loading" : state.error ? "error" : "ready",
        error: state.error,
        failures: state.failures,
        load: () => {
          void directory.load().catch(() => {
          });
        }
      }
    );
  }
  function Picker(props) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(View, { ...props });
  }
  function Control(props) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(View, { ...props, full: true });
  }
  function CatalogPicker({ showEffort, ...props }) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(SettingsModelPicker, { ...props, recents, recentText, t, brands, pickerOnly: !showEffort });
  }
  const service = {
    Picker,
    Control,
    CatalogPicker,
    registerBrand(component) {
      const registration = { component };
      brands.set(registration);
      return () => {
        if (brands.getSnapshot() === registration) brands.set({ component: null });
      };
    }
  };
  return { ...service, brands };
}

// src/client.ts
var inject = ["slots", "sessions", "modelDirectories", "remote", "remote.session", "locale"];
function apply(ctx) {
  let storage;
  try {
    storage = window.localStorage;
  } catch {
  }
  const recents = new RecentModels(storage);
  ctx.effect(() => () => recents.dispose());
  ctx.effect(() => ctx.locale.register("codex-model-selector", recentLocales));
  const recentText = ctx.locale.bind("codex-model-selector");
  const { brands, ...modelPickers } = createModelPickerService(ctx, recents, recentText);
  ctx.effect(() => ctx.provide("modelPickers", modelPickers));
  ctx.slots.inject("settings.model-redirect.picker", () => ctx.slots.register({
    name: "settings.model-redirect.picker",
    locale: "model",
    inject: () => ({ recents, recentText, brands })
  }, SettingsModelPicker));
  ctx.effect(() => {
    const style = document.createElement("style");
    style.dataset.plugin = "dsh-codex-model-selector";
    style.textContent = cssText;
    document.head.append(style);
    return () => style.remove();
  });
  ctx.slots.inject("conversation.input.model", () => ctx.slots.register({
    name: "conversation.input.model",
    priority: -10,
    locale: "model",
    inject(sessionId) {
      const directory = ctx.modelDirectories.directoryFor(sessionId);
      const available = ctx.sessions.subagentAddress(sessionId) === void 0;
      const speed = () => ctx.slots.entries("conversation.input.right").find((entry) => entry.options.id === "codex-speed" && entry.inject)?.inject(sessionId);
      return {
        recents,
        recentText,
        brands,
        available,
        loadSpeed: async () => speed()?.loadSpeed?.() ?? { visible: false, tier: "standard" },
        setSpeed: async (tier) => speed()?.setSpeed?.(tier) ?? false,
        directory: directory.store,
        load: () => {
          if (available) void directory.load().catch(() => {
          });
        },
        select: (selection) => available ? directory.select(selection).then(() => true, () => false) : Promise.resolve(false)
      };
    }
  }, ModelSelect));
  ctx.slots.inject("conversation.input.right", () => ctx.slots.register({
    name: "conversation.input.right",
    id: "codex-speed",
    priority: -10
  }, () => null));
}

return module.exports;}});
