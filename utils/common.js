export function compareTimestamp(timestamp) {
    const currentTime = new Date().getTime();
    const timeDiff = currentTime - timestamp;

    if (timeDiff < 60 * 1000) {
        return '1分钟内';
    } else if (timeDiff < 60 * 60 * 1000) {
        return `${Math.floor(timeDiff / (60 * 1000))}分钟`;
    } else if (timeDiff < 24 * 60 * 60 * 1000) {
        return `${Math.floor(timeDiff / (60 * 60 * 1000))}小时`;
    } else if (timeDiff < 30 * 24 * 60 * 60 * 1000) {
        return `${Math.floor(timeDiff / (24 * 60 * 60 * 1000))}天`;
    } else if (timeDiff < 3 * 30 * 24 * 60 * 60 * 1000) {
        return `${Math.floor(timeDiff / (30 * 24 * 60 * 60 * 1000))}月`;
    } else {
        return null;
    }
}



export function gotoHome(){
	uni.showModal({
		title:"提示",
		content:"页面有误将返回首页",
		showCancel:false,
		success:(res)=>{
			if(res.confirm){
				uni.reLaunch({
					url:"/pages/index/index"
				})
			}
			
		}
	})
}
