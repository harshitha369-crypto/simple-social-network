let graph = {};

function addFriend() {

    let user1 = document.getElementById("user1").value;
    let user2 = document.getElementById("user2").value;

    if (!graph[user1]) {
        graph[user1] = [];
    }

    if (!graph[user2]) {
        graph[user2] = [];
    }

    graph[user1].push(user2);
    graph[user2].push(user1);

    document.getElementById("output").innerHTML =
        "Friend Added: " + user1 + " ↔ " + user2;
}

function displayNetwork() {

    let result = "";

    for (let user in graph) {

        result += "<b>" + user + "</b> → ";

        result += graph[user].join(", ");

        result += "<br><br>";
    }

    document.getElementById("output").innerHTML = result;
}

function runBFS() {

    let start = prompt("Enter starting user:");

    let visited = [];
    let queue = [];

    visited.push(start);
    queue.push(start);

    let result = "";

    while (queue.length > 0) {

        let current = queue.shift();

        result += current + " ";

        for (let neighbor of graph[current]) {

            if (!visited.includes(neighbor)) {

                visited.push(neighbor);
                queue.push(neighbor);
            }
        }
    }

    document.getElementById("output").innerHTML =
        "BFS Traversal:<br>" + result;
}

function runDFS() {

    let start = prompt("Enter starting user:");

    let visited = [];
    let stack = [];

    stack.push(start);

    let result = "";

    while (stack.length > 0) {

        let current = stack.pop();

        if (!visited.includes(current)) {

            visited.push(current);

            result += current + " ";

            for (let neighbor of graph[current]) {

                stack.push(neighbor);
            }
        }
    }

    document.getElementById("output").innerHTML =
        "DFS Traversal:<br>" + result;
}

function shortestPath() {

    let start = prompt("Enter Start User:");
    let end = prompt("Enter End User:");

    let queue = [[start]];
    let visited = [];

    while (queue.length > 0) {

        let path = queue.shift();

        let node = path[path.length - 1];

        if (node === end) {

            document.getElementById("output").innerHTML =
                "Shortest Path:<br>" + path.join(" → ");

            return;
        }

        if (!visited.includes(node)) {

            visited.push(node);

            for (let neighbor of graph[node]) {

                let newPath = [...path, neighbor];

                queue.push(newPath);
            }
        }
    }

    document.getElementById("output").innerHTML =
        "No Path Found";
}