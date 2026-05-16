const getMoves = ([x,y]) => {
        const moves = [];
        if (x+1 <=7 && y+2 <= 7) moves.push([x+1, y+2]);
        if (x+1 <=7 && y-2 >=0) moves.push([x+1, y-2]);
        if (x+2 <=7 && y+1<=7) moves.push([x+2, y+1]);
        if (x+2 <=7 && y-1>=0) moves.push([x+2, y-1]);
        if (x-1 >=0 && y+2<=7) moves.push([x-1, y+2]);
        if (x-1 >=0 && y-2 >=0) moves.push([x-1, y-2]);
        if (x-2 >=0 && y+1<=7) moves.push([x-2, y+1]);
        if(x-2 >=0 && y-1 >=0) moves.push([x-2, y-1]);

        return moves;
    };

function knightMoves ([a,b],[c,d]) {
    const path = [];
    if (a<0 || b<0 || c<0 || d<0 
        || a>7 || b>7 || c>7 || d>7
    ) {
        return ("Please, choose only numbers from 0 to 7!");
    }
    else if (getMoves([a,b]).some(move => move[0]===c && move[1]===d)) {
        path.unshift([a,b], [c,d]);
        return ("you made it in " + (path.length-1) + " move! Your path is:" + path.map(position => `
        [${position}]`).join("\n"));
    }
    else if(a===c && b===d) {
        return ("You needed 0 move, You're already at" + `[${[a,b]}]`)
    }
    else {

        const queue = [];
        queue.push([a,b]);
        const visited = [];
        visited.push([a,b]);
        const parentTracking = [];
        parentTracking.push([[a,b], null]);

        while (queue.length > 0) {
            const element = queue.shift();

            if(element[0] === c && element[1] === d ) {
                let current = element;
                while(current !== null) {
                    path.unshift(current);
                    for (let i=0; i<parentTracking.length; i++) {
                        const currentTrack = parentTracking[i];
                        if (currentTrack[0][0] === current[0] && currentTrack[0][1] === current[1]) {
                            current = currentTrack[1];
                            break;
                        };
                    };
                };
                break
            };

            const moves = getMoves(element);
            for (let i=0; i<moves.length; i++) {
                const currentMove = moves[i];
                if(!visited.some(move => move[0]===currentMove[0] && move[1]===currentMove[1])) {
                    queue.push(currentMove);
                    visited.push(currentMove);
                    parentTracking.push([currentMove, element]);
                }
                
            };
        };

    };

    return  ("you made it in " + (path.length-1) + " moves! Your path is:" + path.map(position => `
        [${position}]`).join("\n")); 

};

console.log("knightMoves([3,3], [4,3]): ", knightMoves([3,3], [4,3]));
console.log("knightMoves([3,3], [5,2]): ", knightMoves([3,3], [5,2]));
console.log("knightMoves([3,3], [3,3]): ", knightMoves([3,3], [3,3]));
console.log("knightMoves([-3,-4], [3,3]): ", knightMoves([-3,-4], [3,3]));