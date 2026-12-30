// Everything that changes with the flavor lives here.
// bg = page color (the big X's are a lighter tint of it), text = words on top, star = the one fruit on the flavor wall
// fruit = cut-outs in img/fruit, in the order of SPOTS in hero.js: behind left, behind right, front low, front left, far right, far left, close to the camera.
//         name, then optionally ~ to mirror it, @degrees to turn it, *number to resize it.
const FLAVORS=[
 {id:'fierce-punch',name:'Fierce Punch',notes:'Cherry, raspberry, blood orange',bg:'#D5273A',text:'#FFFFFF',fruit:'bloodorange-1 cherry-1@22*1.05 bloodorange-3 raspberry-1@-38 raspberry-3@50 cherry-2@-60 raspberry-3@-30',star:'bloodorange-1'},
 {id:'maxxego-original',name:'Maxxego Original',notes:'Kiwi strawberry',bg:'#9AD336',text:'#3F1620',fruit:'kiwi-1 strawberry-2@32 kiwi-1 strawberry-3@-20 strawberry-4@40 strawberry-5@-70 strawberry-1@-140',star:'kiwi-1'},
 {id:'pineapple-blast',name:'Pineapple Blast',notes:'Golden pineapple, lime',bg:'#FFD60A',text:'#3A2510',fruit:'pineapple-1@40*1.4 lime-1 pineapple-2*1.1 lime-2@-50 pineapple-4@48*1.35 lime-1 lime-1',star:'pineapple-2'},
 {id:'tropical-fruit-punch',name:'Tropical Fruit Punch',notes:'Pineapple, mango, cherry',bg:'#FB7E22',text:'#4F0826',fruit:'pineapple-1@40*1.4 mango-1@28*1.05 cherry-1@38*1.05 mango-2@-52*1.05 pineapple-2 cherry-2@-60 pineapple-2',star:'mango-2'},
 {id:'strawberry-cream',name:'Strawberry Cream',notes:'Strawberry, vanilla, cream',bg:'#FB93A8',text:'#74162A',fruit:'strawberry-1@-42 vanilla-1@52*1.3 strawberry-3@40 cream-1@-30 strawberry-4@40 strawberry-2@-70 strawberry-5@-130',star:'strawberry-1'},
 {id:'acai-berry',name:'Açaí Berry',notes:'Açaí, blueberry, blackberry',bg:'#6A2596',text:'#FFFFFF',fruit:'blackberry-1@-34*1.05 blueberry-1@24 blackberry-1~@38*1.05 blueberry-2@-30*1.1 blueberry-1@80 blackberry-1@-60 blueberry-1@-40',star:'blueberry-1'},
 {id:'peach-mango',name:'Peach Mango',notes:'Ripe peach, sweet mango',bg:'#FFA347',text:'#4E1C15',fruit:'peach-1@-38 mango-2@62*1.1 peach-3@24*1.1 mango-1@-46*1.1 peach-2@40 mango-3@-60 peach-2@-50',star:'peach-3'},
 {id:'recovery',name:'Recovery',notes:'Coconut, lime, sea salt',bg:'#0C8A7F',text:'#FFFFFF',fruit:'coconut-1@-24 lime-1*1.05 coconut-4@20*1.1 lime-2@-35 coconut-3@60 seasalt-1@30*1.4 seasalt-1@-20',star:'coconut-1'},
 {id:'glacier-rush',name:'Glacier Rush',notes:'Icy mint, white grape',kind:1,bg:'#A6DBEB',text:'#141416',fruit:'whitegrape-1@-62*1.25 mint-1@30 whitegrape-1@118*1.1 mint-2@-40 mint-3@50 mint-1@-60 mint-1@20',star:'whitegrape-1'},
 {id:'midnight-rush',name:'Midnight Rush',notes:'Black cherry, blackcurrant',kind:1,bg:'#2A1230',text:'#FFFFFF',fruit:'blackcherry-1@-40*1.1 blackcurrant-1@40*1.15 blackcherry-1~@38*1.05 blackcurrant-1~@-50*1.15 blackcherry-2@50 blackcherry-2@-70 blackcherry-2@-28',star:'blackcherry-1'}
];
