function knightMoves ([a,b],[c,d]) {
    const paths = [];
    if (getMoves([a,b]).includes([c,d])) {
        path.unshift([a,b], [c,d]);
    }
    else {

        const queue = [];
        queue.push([a,b]);
        const visited = [];

        while (queue.length > 0) {
            const element = queue.shift();
            visited.push(element);

            const moves = getMoves(element);
            for (let i=0; i<moves.length; i++) {
                if(!visited.includes(moves[i])) queue.push(moves[i]);
            };
        };
    };

};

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