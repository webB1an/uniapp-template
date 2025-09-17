<script setup lang="ts">
// import { storeToRefs } from "pinia";
import { onHide, onLaunch, onLoad, onShow } from "@dcloudio/uni-app";

defineOptions({
  options: {
    styleIsolation: "shared",
  },
});
onLaunch(() => {
  console.log("App Launch");
});
onLoad(() => {
  console.log("App Load");
});
onShow(async () => {
  console.log("App Show");
});
onHide(() => {
  console.log("App Hide");
});
</script>

<style lang="scss">
// stylelint-disable-next-line
page,
view,
image,
button,
text,
scroll-view {
  box-sizing: border-box;
}

/* H5 环境样式变量设置 */
:root {
}

/* 小程序环境样式变量设置 */
// stylelint-disable-next-line
page {
}
</style>
