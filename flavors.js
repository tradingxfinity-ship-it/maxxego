// Everything that changes with the flavor lives here.
// bg = page color (the big X is a lighter tint of it), text = words on top, fruit = cut-outs in img/fruit, star = the one fruit shown on the flavor wall
const FLAVORS=[
 {id:'fierce-punch',name:'Fierce Punch',notes:'Cherry, raspberry, blood orange',bg:'#D5273A',text:'#FFFFFF',fruit:['cherry','bloodorange','raspberry'],star:'bloodorange-1'},
 {id:'maxxego-original',name:'Maxxego Original',notes:'Kiwi strawberry',bg:'#9AD336',text:'#3F1620',fruit:['kiwi','strawberry'],star:'kiwi-1'},
 {id:'pineapple-blast',name:'Pineapple Blast',notes:'Golden pineapple, lime',bg:'#FFD60A',text:'#3A2510',fruit:['pineapple','lime'],star:'pineapple-4'},
 {id:'tropical-fruit-punch',name:'Tropical Fruit Punch',notes:'Pineapple, mango, cherry',bg:'#FB7E22',text:'#4F0826',fruit:['mango','pineapple','cherry'],star:'cherry-3'},
 {id:'strawberry-cream',name:'Strawberry Cream',notes:'Strawberry, vanilla, cream',bg:'#FB93A8',text:'#74162A',fruit:['strawberry','vanilla','cream'],star:'strawberry-1'},
 {id:'acai-berry',name:'Açaí Berry',notes:'Açaí, blueberry, blackberry',bg:'#6A2596',text:'#FFFFFF',fruit:['blueberry','blackberry'],star:'blueberry-2'},
 {id:'peach-mango',name:'Peach Mango',notes:'Ripe peach, sweet mango',bg:'#FFA347',text:'#4E1C15',fruit:['peach','mango'],star:'peach-1'},
 {id:'recovery',name:'Recovery',notes:'Coconut, lime, sea salt',bg:'#0C8A7F',text:'#FFFFFF',fruit:['coconut','lime','seasalt'],star:'coconut-1'},
 {id:'glacier-rush',name:'Glacier Rush',notes:'Icy mint, white grape',kind:1,bg:'#A6DBEB',text:'#141416',fruit:['whitegrape','mint'],star:'whitegrape-1'},
 {id:'midnight-rush',name:'Midnight Rush',notes:'Black cherry, blackcurrant',kind:1,bg:'#2A1230',text:'#FFFFFF',fruit:['blackcherry','blackcurrant'],star:'blackcherry-1'}
];
// Which cut-outs to use for each fruit: cherry [1,2,3] means cherry-1.webp, cherry-2.webp, cherry-3.webp
const CUTS={cherry:[3,1,2],bloodorange:[1,3,2],raspberry:[2,3,1],kiwi:[1,3],strawberry:[1,3,2],pineapple:[2,4,1],lime:[2,1,3],mango:[2,4,3],
 vanilla:[2],cream:[1],blueberry:[2,1],blackberry:[1,2],peach:[1,2,3],coconut:[1,2],seasalt:[1,2],whitegrape:[1,2,3],mint:[1,3],blackcherry:[1,2],blackcurrant:[2,1]};
