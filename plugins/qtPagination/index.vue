<template>
    <div class="qt-pagination">
        <span class="qt-pagination__total">{{ "共 " + total + " 条" }}</span>
        <button type="button" class="btn-prev" :disabled="currentSize == 1 ? 'true' : 'false'">
            <div class="qt-arrow qt-arrow-left" @click="prev" :class="currentSize == 1 ? 'disabled' : ''"></div>
        </button>
        <ul class="qt-pager">
            <li class="number" :class="currentSize == o ? 'active' : ''" v-for="(o, index) in pages" :key="index"
                @click="sizeChange(o)">
                <span>{{ o }}</span>
            </li>
            <li class="btn-quickprev" v-if="currentSize >= 6" @click="quickprev">
                <span>{{ "···" }}</span>
            </li>
            <li class="btn-quicknext" v-if="sizeCount >= 6 && currentSize + 5 <= sizeCount" @click="quicknext">
                <span>{{ "···" }}</span>
            </li>
        </ul>
        <button type="button" class="btn-next" :disabled="currentSize == sizeCount ? 'true' : 'false'">
            <div class="qt-arrow qt-arrow-right" @click="next" :class="currentSize == sizeCount ? 'disabled' : ''"></div>
        </button>
        <span class="qt-pagination__sizes" v-if="isShowSizeChange">
            <qtSelect class="qtSelect" v-model="pageSize" :selectList="selectList" @change="selectChange" />
        </span>
        <!-- <span class="qt-pagination__jump">
            {{ "前往" }}
            <div class="qt-input qt-pagination__editor is-in-pagination">
                <input type="number" min="1" class="qt-input__inner" :value="currentSize" @blur="inputBlur">
            </div>
            {{ "页" }}
        </span> -->
    </div>
</template>
<script>
export default {
    name: "qtPagination",
    props: {
        total: {
            type: Number,
            default: 200
        },
        size: {
            type: Number,
            default: 10
        },
        current: {
            type: Number,
            default: 1
        },
        isShowSizeChange: {
            type: Boolean,
            default: true
        },

    },
    data() {
        return {
            pageSize: 0,
            selectList: [{
                label: "10条/页",
                value: 10,
            }, {
                label: "20条/页",
                value: 20,
            }, {
                label: "30条/页",
                value: 30,
            }, {
                label: "50条/页",
                value: 50,
            }, {
                label: "100条/页",
                value: 100,
            }],
            sizeCount: 0,
            currentSize: 0,
        }
    },
    computed: {
        pages() {
            if (this.sizeCount <= 6) return this.sizeCount
            if (this.currentSize <= 5) return [1, 2, 3, 4, 5, "...", this.sizeCount]
            else if (this.currentSize > this.sizeCount - 5) return [1, '...', this.sizeCount - 4, this.sizeCount - 3, this.sizeCount - 2, this.sizeCount - 1, this.sizeCount]
            else return [1, '...', this.currentSize - 1, this.currentSize, this.currentSize + 1,  '...', this.sizeCount]
        }
    },
    watch: {
        total: function (params) {
            this.pageSize = this.size
            this.currentSize = this.current
            this.sizeCount = Math.ceil((this.total ? this.total : 1) / this.pageSize)
        }
    },
    mounted() {
        this.$nextTick(() => {
            this.pageSize = this.size
            this.currentSize = this.current
            this.sizeCount = Math.ceil((this.total ? this.total : 1) / this.pageSize)
        })
    },
    watch: {
      total(val){
        this.sizeCount = Math.ceil((this.total ? this.total : 1) / this.pageSize)
      }
    },
    methods: {
        sizeChange(val) {
            this.currentSize = val
            this.sizeIndex = val
            this.$emit("currentChange", val);
        },
        selectChange(val) {
            this.sizeCount = Math.ceil((this.total ? this.total : 1) / val)
            this.$emit("sizeChange", val)
        },
        prev() {
            if (this.currentSize > 1) {
                this.currentSize -= 1
                this.$emit("currentChange", this.currentSize);
            }
        },
        next() {
            if (this.currentSize < this.sizeCount) {
                this.currentSize += 1
                this.$emit("currentChange", this.currentSize);
            }
        },
        quickprev() {
            this.currentSize -= 5
            if (!this.currentSize) this.currentSize = 1
            this.$emit("currentChange", this.currentSize);
        },
        quicknext() {
            this.currentSize += 5
            if (this.currentSize > this.sizeCount) this.currentSize = this.sizeCount
            this.$emit("currentChange", this.currentSize);
        },
        inputBlur(val) {
        }
    }
}
</script>
<style lang="scss" scoped>
.qt-pagination {
    float: right;
    white-space: nowrap;
    padding: 2px 5px;
    color: #303133;
    font-weight: 700;
    position: relative;

    &::before &::after {
        display: table;
        content: "";
    }

    &::after {
        clear: both;
    }

    .qt-pagination__total {
        margin-right: 10px;
        font-weight: 400;
        color: #606266;
    }

    .pagination__sizes {
        margin: 0 10px 0 0;
        font-weight: 400;
        color: #606266;
    }

    .btn-prev,
    .btn-next {
        padding-right: 12px;

        .disabled {
            border-top: 1px solid #c0c4cc;
            border-left: 1px solid #c0c4cc;
            cursor: not-allowed;
        }
    }

    .btn-prev,
    .btn-next {
        background: 50% no-repeat;
        background-size: 16px;
        background-color: transparent;
        cursor: pointer;
        margin: 0;
        color: #303133;
        margin-left: 10px;
        margin-top: 10px;
    }

    button {
        border: none;
        padding: 0 6px;
        background: transparent;
    }
}

// .qt-arrow-left {
//     width: 0;
//     height: 0;
//     border-top: 10px solid transparent;
//     border-right: 10px solid #303133;
//     border-bottom: 10px solid transparent;
//     border-left: 10px solid transparent;
//     margin-top: 5px;
// }
.qt-arrow {
    box-sizing: unset;
    width: 8px;
    height: 8px;
    border-top: 1px solid #000;
    border-left: 1px solid #000;
    transition: all 0.4s;
    // position: relative;
    right: 8px;
    cursor: pointer;
    -webkit-user-select: none;
    -moz-user-select: none;
    user-select: none;
}

.qt-arrow-left {
    transform: rotate(-45deg);
}

.qt-arrow-right {
    transform: rotate(135deg);
}

span:not([class*=suffix]) {
    display: inline-block;
    font-size: 13px;
    min-width: 35.5px;
    height: 28px;
    line-height: 28px;
    vertical-align: top;
    box-sizing: border-box;
}

.qt-pager {
    user-select: none;
    list-style: none;
    display: inline-block;
    vertical-align: top;
    font-size: 0;
    padding: 0;
    margin: 0;

    li {
        padding: 0 4px;
        background: #f3f3f3;
        vertical-align: top;
        display: inline-block;
        font-size: 13px;
        min-width: 28px;
        height: 28px;
        line-height: 28px;
        cursor: pointer;
        box-sizing: border-box;
        text-align: center;
        margin: 0;
    }

    .active {
        color: #409eff;
        cursor: default;
    }
}

.qtSelect {
    height: 30px;
    flex: 1;
    width: 100px;
    color: #606266;
    font-weight: normal;
}

.qt-pagination__jump {
    margin-left: 10px;
    font-weight: 400;
    color: #606266;
}

.qt-pagination__editor.qt-input {
    width: 50px;
}

.qt-input {
    position: relative;
    font-size: 14px;
    display: inline-block;
    width: 100%;
}

.qt-pagination__editor {
    line-height: 18px;
    padding: 0 2px;
    height: 28px;
    text-align: center;
    margin: 0 2px;
    box-sizing: border-box;
    border-radius: 3px;
}

.qt-pagination__editor.qt-input .elqt-input__inner {
    height: 28px;
}

.qt-pagination__jump .qt-input__inner {
    padding: 0 3px;
}

.qt-pagination .qt-input__inner {
    text-align: center;
    -moz-appearance: textfield;
    line-height: normal;
}

.qt-input__inner {
    -webkit-appearance: none;
    background-color: #fff;
    background-image: none;
    border-radius: 4px;
    border: 1px solid #dcdfe6;
    box-sizing: border-box;
    color: #606266;
    display: inline-block;
    font-size: inherit;
    height: 28px;
    line-height: 28px;
    outline: none;
    padding: 0 15px;
    transition: border-color .2s cubic-bezier(.645, .045, .355, 1);
    width: 100%;
}

.btn-quicknext {
    position: absolute;
    top: 0px;
    right: 185px;
}

.btn-quickprev {
    position: absolute;
    top: 0px;
    left: 143px;
}
</style>