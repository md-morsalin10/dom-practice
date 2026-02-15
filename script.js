const ilItem = document.getElementsByTagName("li");
        for(const il of ilItem){
            // console.log(il.innerText)
        }
        const allHeading = document.getElementsByTagName("h1");
        for(const heading of allHeading){
            // console.log(heading.innerText)
        }

        // const foodTitle = document.getElementById("food-title");
        // foodTitle.style.color = 'red'

        const favoritePlayer = document.getElementsByClassName("player-item");
        // console.log(favoritePlayer)
        
        for(const player of favoritePlayer){
            // console.log(player.innerText)
            player.style.fontWeight = 'bold'
            player.style.color = 'green'
        }



        const foodItem = document.querySelectorAll(".food-list");
        // console.log(foodItem)
        for(let item of foodItem){
            item.style.color = "blue"
        }
    