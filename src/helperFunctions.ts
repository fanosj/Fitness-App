function numberPad(num : number) {
    return String(num).padStart(2, "0");
}

export function duration(startTime: number | null, endTime : number) {
    if(startTime === null) {
        return 0
    }
    return endTime - startTime
}

export function formatDuration(startTime : number | null, endTime : number){
    if (startTime === null) 
        return "0:00:00"
    const time = (endTime - startTime) / 1000
    const hour = Math.floor(time/3600)
    const minute = Math.floor(time/60 %60)
    const second = Math.floor(time %60)
    return `${hour}:${numberPad(minute)}:${numberPad(second)}`;
}