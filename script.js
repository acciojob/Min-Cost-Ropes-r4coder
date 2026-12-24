function mincost(arr) {
    if (arr.length <= 1)
	{
	     return 0;	
	} 
		

    arr.sort((a, b) => a - b);

    let cost_cal = arr[0];
    let total_cost = 0;

    for (let i = 1; i < arr.length; i++) {
        cost_cal += arr[i];
        total_cost += cost_cal;
    }

    return total_cost;
}

module.exports = mincost;