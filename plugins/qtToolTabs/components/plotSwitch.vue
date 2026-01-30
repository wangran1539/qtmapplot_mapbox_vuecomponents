<template>
  <div id="plotSwitch">
    <div class="plotList">
        <div class="plotItem" v-for="(item,index) in plotList" :key="index">
            <div class="plotIcon">

            </div>
            <div class="plotTitle">
                {{item}}
            </div>
        </div>
    </div>
  </div>
</template>

<script>
export default {
    data(){
        return{
            plotList:["军标","棋子","象形","模型"]
        }
    }
};
</script>

<style lang="scss" scoped>
#plotSwitch {
  width: 300px;
  background: #f3f7f9;
  padding: 20px 10px 16px 10px;
  border-radius: 8px;
  box-shadow: 0 2px 2px rgb(0 0 0 / 22%);
  transform: translateY(calc(-50% + 10px));
  .plotList{
    display: flex;
    justify-content: space-around;
    .plotItem{
        display: flex;
        flex-direction: column;
        justify-content: center;
        .plotIcon{
            width: 50px;
            height: 50px;
            border: 1px solid #000000;
            border-radius:8px ;
        }
        .plotTitle{
            margin-top: 10px;
            width: 50px;
            text-align: center;
        }
    }

  }
}
</style>