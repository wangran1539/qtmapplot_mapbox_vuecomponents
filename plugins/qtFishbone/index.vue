<template>
    <div class="qtFishbone" id="bar">
        <div id="proceed" class="already"></div>
        <div id="proDot" class="dot">
            <div class="line"></div>
        </div>
        <!-- <div id="data" class="data">0</div> -->
    </div>
</template>
<script>
export default {
    name: "qtFishbone",
    mounted() {
        window.onload = function () {
            var bar = document.getElementById("bar")
            var proDot = document.getElementById("proDot")
            var disY = ""
            const maxZoom = window.map.getMaxZoom()
            const zoom = window.map.getZoom()
            let ll = zoom / maxZoom * (bar.offsetHeight - proDot.offsetHeight)
            proDot.style.bottom = ll - 2 + "px"
            document.getElementById("proceed").style.height = bar.offsetHeight - ll + "px"
            proDot.onmousedown = function (ev) {
                let y = ev.y
                var myEvent = ev
                if (!disY) disY = myEvent.clientY + ll
                //鼠标移动事件
                document.onmousemove = function (ev) {
                    let y2 = ev.y
                    var myEvent = ev
                    var l = disY - myEvent.clientY
                    if (l < 0) l = 0
                    else if (l > bar.offsetHeight - proDot.offsetHeight) l = bar.offsetHeight - proDot.offsetHeight
                    proDot.style.bottom = l - 2 + "px"
                    let proceedHeight = bar.offsetHeight - l
                    document.getElementById("proceed").style.height = proceedHeight + "px"
                    var petcent = Math.floor((1 - proceedHeight / bar.offsetHeight) * 100)
                    var dataValue = Math.floor(petcent * (100 / 94))
                    // document.getElementById("data").innerHTML = dataValue
                    var scale = l / (bar.offsetHeight - proDot.offsetHeight)
                    window.map.setZoom(maxZoom * scale)
                    // if (y2 < y) {
                    //     let zoomIn = window.map.getZoom() + 0.1
                    //     window.map.setZoom(zoomIn)
                    //     // console.log("zoomIN");
                    // } else {
                    //     let zoomOut = window.map.getZoom() - 0.1
                    //     window.map.setZoom(zoomOut)
                    //     // console.log("zoomOut");
                    // }
                }
                document.onmouseup = function () {
                    document.onmousemove = null
                }
            }
        }
    }
}
</script>
<style lang="scss" scoped>
.qtFishbone {
    position: fixed;
    bottom: 170px;
    right: 30px;
    width: 10px;
    height: 200px;
    background-color: #2979fe;
    border-radius: 0;

    .dot {
        display: flex;
        position: absolute;
        bottom: -2px;
        right: -2px;
        width: 12px;
        height: 10px;
        background-color: #fff;
        border: 1px solid #000;
        border-radius: 0;
        cursor: pointer;

        .line {
            width: 50%;
            border: 1px solid #2979fe;
            height: 0px;
            margin: auto;
        }
    }

    .data {
        position: absolute;
        top: -30px;
        right: 0;
        text-align: center;
    }

    .already {
        background-color: #e4e7ed;
        border: 1px solid #000;
        height: 100%;
        border-radius: 0;
    }
}
</style>