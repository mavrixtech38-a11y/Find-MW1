export type DemoBusiness = {
  id:string; name:string; category:string; locality:string; description:string;
  kind:string; image:string; status:"Illustrative demo"; products:string[];
};
export const demoBusinesses:DemoBusiness[] = [
 {id:"demo-01",name:"Mlimi Market Studio",category:"Fashion",locality:"Blantyre · Illustrative",description:"A demonstration profile for locally made clothing and accessories.",kind:"Online seller",image:"https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000",status:"Illustrative demo",products:["Everyday tote","Printed shirt"]},
 {id:"demo-02",name:"Lakeview Table",category:"Food & dining",locality:"Mangochi · Illustrative",description:"A demonstration food business profile. Not a real listing.",kind:"Storefront",image:"https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000",status:"Illustrative demo",products:["Seasonal menu"]},
 {id:"demo-03",name:"Brightline Creatives",category:"Creative services",locality:"Lilongwe · Illustrative",description:"A sample creative service provider portfolio for prototype navigation.",kind:"Service provider",image:"https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000",status:"Illustrative demo",products:["Brand photography","Short-form video"]},
 {id:"demo-04",name:"Green Basket Grocers",category:"Groceries",locality:"Mzuzu · Illustrative",description:"A sample grocery seller profile using demonstration content.",kind:"Storefront",image:"https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000",status:"Illustrative demo",products:["Fresh produce"]},
 {id:"demo-05",name:"Crafted Home MW",category:"Home & living",locality:"Zomba · Illustrative",description:"An example home-based maker profile with a public locality only.",kind:"Home-based",image:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1000",status:"Illustrative demo",products:["Woven basket","Home décor"]},
 {id:"demo-06",name:"MoveWell Studio",category:"Health & wellness",locality:"Blantyre · Illustrative",description:"A demonstration wellness provider profile. Availability is not live.",kind:"Service provider",image:"https://images.unsplash.com/photo-1540555700478-4be289fbeuaa?w=1000",status:"Illustrative demo",products:["Wellness session"]}
];
export const categories = ["Food & dining","Fashion","Beauty","Groceries","Home & living","Electronics","Automotive","Creative services","Construction","Health & wellness","Education","Professional services"];
export const isDemo = true;