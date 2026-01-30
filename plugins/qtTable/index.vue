<template>
  <div class="qtTable">
    <div class="qtTableMain">
      <table
        border="1"
        width="100%"
        cellpacing="0"
        cellpadding="5"
        align="center"
      >
        <thead>
          <!--  表头 -->
          <tr>
            <th v-if="isShowCheck">
              <tsbhCheckbox
                v-model="tableHeadObj.isCheck"
                :key="tableHeadObj.id"
                :node="tableHeadObj"
                @change="outTextIsBackgroundChangeEvent"
                @nodeCheckObj="nodeCheckObj"
                class="outTextIsBackground"
              />
            </th>
            <th v-for="(j, index) in tableHeadObj.tableHeadList" :key="index">
              {{ j.text }}
            </th>
            <th v-if="!includesSelect">
              <select
                :class="selectValue === 0 ? 'select' : 'chooseSelect'"
                v-model="selectValue"
                @change="handleChange"
              >
                <option
                  class="option"
                  :value="i.value"
                  v-for="i in selectList"
                  :key="i.value"
                >
                  {{ i.text }}
                </option>
              </select>
            </th>
          </tr>
        </thead>
        <tbody>
          <!-- 表格内容 -->
          <tr
            :class="tableChooseList.indexOf(item.id) !== -1 ? 'activeTr' : 'tr'"
            v-for="(item, index) in desserts"
            :key="index"
            @click="handleTr(item)"
            @contextmenu.prevent="itemContextmenu($event, item, index)"
          >
            <td v-if="isShowCheck">
              <tsbhCheckbox
                v-model="item.isCheck"
                :key="item.id"
                :node="item"
                @change="outTextIsBackgroundChangeEvent"
                @nodeCheckObj="nodeCheckObj"
                class="outTextIsBackground"
              />
            </td>
            <!-- <td>{{ item.id }}</td>
            <td>{{ item.name }}</td>
            <td>{{ item.fat }}</td>
            <td>{{ item.carbs }}</td>
            <td>{{ item[`${selectValue}`] ? item[`${selectValue}`] : "" }}</td> -->

            <td :style="{width: j.code==='position' ? '170px' : 'auto'}" v-for="(j, ind) in tableHeadObj.tableHeadList" :key="ind">
              <div :style="`width:${j.code==='position' ? '80%' : '100%'};float: ${j.code==='position' ? 'left' : 'none'}`">{{ j.code==='position' ? changeText(item[j.code]) : item[j.code]}}</div>
              <div class="positionIcon" v-if="j.code==='position' && item.movable" v-html="svgConfig.position" @click="changePosition(item)"></div>
            </td>
            <td v-if="!includesSelect">{{ item.feature ? item.feature[`${selectValue}`] ? item.feature[`${selectValue}`] : ""  : '' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="qtTableFoot" v-if="!closePagination">
      <qtPagination
        :total="total"
        :size='size'
        :current='current'
        @currentChange="currentChange"
        @sizeChange="sizeChange"
      />
    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
export default {
  name: "qtTable",
  props: ["tableHeadObj", "desserts", "selectList", "tableChooseList",'size','current','total','closePagination','includesSelect','isShowCheck'],
  data() {
    return {
      svgConfig,
      selectValue: 0,
      nowChangeItem: {}
    };
  },
  methods: {
    currentChange(val) {
      this.$emit("currentChange", val);
    },
    sizeChange(val) {
      this.$emit("sizeChange", val);
    },
    outTextIsBackgroundChangeEvent(val) {
    },
    nodeCheckObj(val) {
      this.$emit("nodeCheckObj", val);
    },
    handleChange(val) {
      this.$emit('selectValue',this.selectValue)
    },
    handleTr(val) {
      this.$emit("handleTr", val);
    },
    itemContextmenu(e, item, index) {
      this.$emit("contextmenu", {
        e: e,
        item: item,
        index: index,
        listIndex: 1,
      });
    },
    changePosition(item){
      this.$message.success('进入选点模式！')
      this.nowChangeItem = JSON.parse(JSON.stringify(item))
      map.on('click',this.handleClick)
    },
    handleClick(e){
      const marker = new mapboxgl.Marker().setLngLat(e.lngLat).addTo(map)
      this.nowChangeItem.position = [e.lngLat.lng,e.lngLat.lat]
      this.$emit('changPosition',this.nowChangeItem)
      setTimeout(() => {
        marker.remove()
      }, 5000);
      map.off('click',this.handleClick)
    },
    changeText(val){
      if(!val) return;
      let newText = JSON.parse(val)
      newText[0] = Number(newText[0].toFixed(2))
      newText[1] = Number(newText[1].toFixed(2))
      return newText
    }
  },
};
</script>

<style lang="scss" scoped>
.qtTable {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  .qtTableMain {
    width: 100%;
    overflow-y: auto;
    flex: 1;
    .tr:nth-child(2n) {
      background-color: rgba(109, 109, 111, 0.1);
    }
    table {
      border-spacing: collapse;
      border-spacing: 0;
      background-color: #fff;
    }
    .tr {
      cursor: pointer;
      text-align: center;
    }
    .tr:hover {
      background-color: #ffe699;
    }
    .activeTr {
      background-color: #ffe699;
    }
    table th {
      background-color: rgba(45, 45, 46, 0.2);
      text-align: center;
      padding: 5px;
    }
    table td {
      text-align: center;
      padding: 5px;
    }
    .outTextIsBackground {
      margin-left: 3px;
    }
    select {
      width: 100%;
      height: 100%;
      border: none;
      background: none;
      font-size: 16px;
      text-align: center;
    }
    .select {
      color: #aaa;
    }
    .chooseSelect {
      color: #000;
    }
    .select:focus,
    .chooseSelect:focus {
      border: none;
      outline: none;
    }
    .option {
      width: 100%;
      margin-top: 15px;
    }
  }
  .qtTableFoot {
    width: 100%;
    margin: 20px 0;
    // height: 50px;
    // background-color: pink;
  }
}
::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  width: 6px;
  background: rgba(218, 218, 218);
}
::-webkit-scrollbar-thumb {
  background-color: rgb(146, 146, 146);
  background-clip: padding-box;
  min-height: 28px;
  transition: background-color 0.3s;
  cursor: pointer;
}
::-webkit-scrollbar-thumb:hover {
  background-color: rgb(146, 146, 146);
}
.positionIcon{
  width: 25px;
  height: 25px;
  float: right;
  cursor: pointer;
}
</style>