"use strict";
require("../common/vendor.js");
function compareTimestamp(timestamp) {
  const currentTime = (/* @__PURE__ */ new Date()).getTime();
  const timeDiff = currentTime - timestamp;
  if (timeDiff < 60 * 1e3) {
    return "1分钟内";
  } else if (timeDiff < 60 * 60 * 1e3) {
    return `${Math.floor(timeDiff / (60 * 1e3))}分钟`;
  } else if (timeDiff < 24 * 60 * 60 * 1e3) {
    return `${Math.floor(timeDiff / (60 * 60 * 1e3))}小时`;
  } else if (timeDiff < 30 * 24 * 60 * 60 * 1e3) {
    return `${Math.floor(timeDiff / (24 * 60 * 60 * 1e3))}天`;
  } else if (timeDiff < 3 * 30 * 24 * 60 * 60 * 1e3) {
    return `${Math.floor(timeDiff / (30 * 24 * 60 * 60 * 1e3))}月`;
  } else {
    return null;
  }
}
exports.compareTimestamp = compareTimestamp;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/common.js.map
