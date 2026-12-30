// Everything that changes with the flavor lives here.
// bg = page color (the big X is a lighter tint of it), text = words on top, star = the one fruit on the flavor wall
// fruit = cut-outs in img/fruit, in this order: top left, top right, bottom left, bottom right, far left, far right. ~ mirrors it.
const FLAVORS=[
 {id:'fierce-punch',name:'Fierce Punch',notes:'Cherry, raspberry, blood orange',bg:'#D5273A',text:'#FFFFFF',fruit:'cherry-1 bloodorange-1 raspberry-1 bloodorange-3 raspberry-3 cherry-2',star:'bloodorange-1'},
 {id:'maxxego-original',name:'Maxxego Original',notes:'Kiwi strawberry',bg:'#9AD336',text:'#3F1620',fruit:'kiwi-1 strawberry-2 strawberry-3 kiwi-2 strawberry-4 kiwi-1',star:'kiwi-1'},
 {id:'pineapple-blast',name:'Pineapple Blast',notes:'Golden pineapple, lime',bg:'#FFD60A',text:'#3A2510',fruit:'pineapple-1 lime-1 lime-2 pineapple-2 lime-1 pineapple-4',star:'pineapple-2'},
 {id:'tropical-fruit-punch',name:'Tropical Fruit Punch',notes:'Pineapple, mango, cherry',bg:'#FB7E22',text:'#4F0826',fruit:'mango-1 pineapple-1 cherry-1 mango-2 pineapple-2 cherry-2',star:'mango-2'},
 {id:'strawberry-cream',name:'Strawberry Cream',notes:'Strawberry, vanilla, cream',bg:'#FB93A8',text:'#74162A',fruit:'strawberry-1 vanilla-1 cream-1 strawberry-3 strawberry-4 strawberry-2',star:'strawberry-1'},
 {id:'acai-berry',name:'Açaí Berry',notes:'Açaí, blueberry, blackberry',bg:'#6A2596',text:'#FFFFFF',fruit:'blackberry-1 blueberry-1 blueberry-2 blackberry-1~ blueberry-1~ blackberry-1',star:'blueberry-1'},
 {id:'peach-mango',name:'Peach Mango',notes:'Ripe peach, sweet mango',bg:'#FFA347',text:'#4E1C15',fruit:'peach-1 mango-2 mango-1 peach-3 peach-2 mango-3',star:'peach-3'},
 {id:'recovery',name:'Recovery',notes:'Coconut, lime, sea salt',bg:'#0C8A7F',text:'#FFFFFF',fruit:'coconut-1 lime-1 seasalt-1 coconut-4 lime-2 coconut-3',star:'coconut-1'},
 {id:'glacier-rush',name:'Glacier Rush',notes:'Icy mint, white grape',kind:1,bg:'#A6DBEB',text:'#141416',fruit:'whitegrape-1 mint-1 mint-2 whitegrape-1~ mint-1~ mint-3',star:'whitegrape-1'},
 {id:'midnight-rush',name:'Midnight Rush',notes:'Black cherry, blackcurrant',kind:1,bg:'#2A1230',text:'#FFFFFF',fruit:'blackcherry-1 blackcurrant-1 blackcurrant-1~ blackcherry-1~ blackcherry-2 blackcherry-2~',star:'blackcherry-1'}
];
