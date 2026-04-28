<template>
	<view class="classLayout pageBg">
		<custom-nav-bar title="分类"></custom-nav-bar>
		<view class="classify">
			<theme-item v-for="item in classifyList" 
			:key="item._id"
			:item="item"
			></theme-item>
		</view>
	</view>
</template>

<script setup>



import {ref} from 'vue'
import {onShareAppMessage,onShareTimeline} from "@dcloudio/uni-app"
import {apiGetClassify} from '@/api/apis.js'


const classifyList=ref([])

const getClassify=async()=>{
	let res=await apiGetClassify({
		pageSize:15
	});
	classifyList.value=res.data
}

onShareAppMessage((e)=>{
	return {
		title:"壁纸123@#",
		path:"/pages/classify/classify"
	}
})

onShareTimeline(()=>{
	return {
		title:"壁纸xiaodao",
		imageUrl:''
	}
})


getClassify();

</script>

<style lang="scss" scoped>
.classify{
	padding:30rpx;
	display:grid;
	grid-template-columns:repeat(3,1fr);
	gap:15rpx;
}

</style>
