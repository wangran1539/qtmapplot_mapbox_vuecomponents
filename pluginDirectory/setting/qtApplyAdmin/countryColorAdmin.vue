<template>
    <div class="qtApplyAdminContainerCCAWrapper">
        <div class="qtApplyAdminContainerCCATitle">
            国家配色方案
        </div>
        <div class="qtApplyAdminContainerCCABox">
            <countryColorTree 
                :CC='CC' 
                @openSetDialog='openSetDialog'
                @itemContextmenu="itemContextmenu" 
                @close='close'/>
        </div>
        <div class="qtApplyAdminContainerAdd" @click="openAddFrom()">新建方案</div>
        <!-- 右击菜单 -->
        <qtContextMenu  ref="qtContextMenu" :contextMenuList="contextMenuList"  @contextMenuItemClick="contextMenuItemClick"/>
        <!-- 新建修改弹框 -->
        <addColorSchemeDialog
            class="qtApplyAdminCSD"
            v-show="addColorSchemeDialog"
            :isEdit="isEdit"
            :CC='CC'
            :CM="CM"
            @close="addColorSchemeDialog = false"
            :http='http'
            :baseUrl='baseUrl'
        />
        <!-- 导入 -->
        <el-dialog  title="编辑方案"  width="30%"  :modal="false"  :visible.sync="exportvisible">
            <el-upload  accept=".json"  action="" :auto-upload="false"  :on-change="handChange">
                <el-button size="small" type="primary">点击上传</el-button>
                <div slot="tip" class="el-upload__tip">
                    只能上传.json文件，
                </div>
            </el-upload>
        </el-dialog>
    </div>
</template>
 
<script>
import addColorSchemeDialog from './colorAdmincomponents/addColorSchemeDialog.vue';
import countryColorTree from './colorAdmincomponents/countryColorTree.vue';

export default {
    props: ['CC','http','baseUrl','CM'],
    components: { countryColorTree, addColorSchemeDialog },
    data(){
        return{
            contextMenuList:[],
            addColorSchemeDialog:false,
            exportvisible:false, //控制导入弹框是否显隐
            isEdit: false, //新增是否是编辑
        }
    },
    methods:{
        itemContextmenu(e, item, index) {
            if(item.applied&&item.dataType===2){
                this.contextMenuList = this.CC.contextMenuListIsUseing
            }else if(item.applied&&item.dataType!==2){
                this.contextMenuList = this.CC.contextMenuListIsUseingAndRule
            }else if(item.dataType!==2){
                this.contextMenuList = this.CC.contextMenuListRule
            }else{
                this.contextMenuList = this.CC.contextMenuList
            }
            this.$refs.qtContextMenu.itemContextmenu(e, item, index);
        },
        //右键菜单点击
        contextMenuItemClick(item, contextMenu, e) {
            switch (item.name) {
                case "新建":
                this.openAddFrom();
                break;
                case "导入":
                this.exportvisible = true
                break;
                case "导出":
                this.exportJSONScheme(contextMenu);
                break;
                case "编辑":
                this.openEditFrom(contextMenu.item);
                break;
                case "应用到场景":
                this.applaction(contextMenu);
                break;
                case "删除":
                this.delScheme(contextMenu);
                break;
            }
        },
        // 打开弹框
        openAddFrom(){
            this.CC.addScheme()
            this.addColorSchemeDialog = true
        },
        openEditFrom(contextMenu){
            this.CC.editScheme(contextMenu)
            this.addColorSchemeDialog = true
            this.schemeName = contextMenu.name
        },
        close(){
            this.addColorSchemeDialog = false
        },
        //点击导入
        handChange(file) {
            let fromData = new FormData();
            fromData.append("file", file.raw);
            this.CC.H.exportScheme(fromData).then((res) => {
                if (res.data.code == 200) {
                    this.$message.success("导入成功");
                    this.CC.getColorList();
                }
            });
           
        },
        //导出方案
        exportJSONScheme(contextMenu) {
            this.CC.H.exportFile(
                contextMenu.item.id
            ).then((res) => {
                let data = JSON.stringify(res.data, null, 4);
                let blob = new Blob([data], { type: "Application/json" });
                if ("msSaveOrOpenBlob" in navigator) {
                    window.navigator.msSaveOrOpenBlob(blob,contextMenu.item.name);
                } else {
                    const elink = document.createElement("a");
                    elink.download = contextMenu.item.name + ".json";
                    elink.style.display = "none";
                    elink.href = URL.createObjectURL(blob);
                    document.body.appendChild(elink);
                    elink.click();
                    URL.revokeObjectURL(elink.href);
                    document.body.removeChild(elink);
                }
            });
        },
        //应用到场景
        applaction(contextMenu) {
            this.CC.JU.scene.scene_user_infoRootUpdate({ country_color_id: contextMenu.item.id }).then(res => {
                this.CC.getColorList()
            })
        },
        // 删除方案
        delScheme(itemData) {
            let parmas = {
                applied: 0,
                id: itemData.item.id,
                name: itemData.item.name,
                userId: 0,
            };
            this.CC.H.delScheme(parmas).then((res) => {
                if(res.data.code == 200 ){
                    this.$message.success("删除成功");
                    this.CC.getColorList();
                }
            });
        },
        //点击打开设置弹框
        openSetDialog(item){
            this.isEdit = item.dataType === 2 ? true : false
            this.CC.editScheme(item)
            this.addColorSchemeDialog = true
            this.schemeName = item.name
        }
    }
};
</script>

<style scoped lang="scss">
.qtApplyAdminContainerCCAWrapper {
    width: 100%;
    display: flex;
    flex-direction: column;
    position: relative;
    .qtApplyAdminContainerCCATitle{
        color: #3074b0;
        font-weight: bold;
    }
    .qtApplyAdminContainerCCABox{
        flex: 1;
        padding: 10px 10px 0px 10px;
        margin:10px 0px 0px 20px ;
        box-sizing: border-box;
        border: 1px solid black;
        background: #fff;
        overflow-y: auto;
        &::-webkit-scrollbar {
            background-color: #f0f0f0;
            width: 8px;
            height: 8px;
        }
        &::-webkit-scrollbar-track {
            background: initial;
        }
        &::-webkit-scrollbar-thumb {
            background: #ccc;
            border-radius: 20px;
            &:hover {
                background: #aaa;
            }
        }
    }
    .qtApplyAdminContainerAdd{
        cursor: pointer;
        margin: 10px 0 0 20px;
        height: 30px;
        width: 70px;
        border: 1px solid #4d4d4d;
        background: #e6e6e6;
        border-radius: 6px;
        cursor: pointer;
        user-select: none;
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 0 20px;
    }
    .qtApplyAdminCSD{
        position: fixed;
        top: 15px;
        left: 495px;
    }
}

</style>