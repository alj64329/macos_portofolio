export interface NavLinkType {
    id: number,
    name:string,
    type:string
}

export interface NavIconType {
    id:number,
    img:string
}

export interface DockAppType{
    id:string,
    name:string,
    icon:string,
    canOpen:boolean
}

export interface BlogPostType{
    id:number,
    date:string,
    title:string,
    image:string,
    link:string
}

export interface TechStackType{
    category:string,
    items:string[]
}


export interface SocialType{
    id:number,
    text:string,
    icon:string,
    bg:string,
    link:string
}

export interface PhotoLinkType{
    id:number,
    icon:string,
    title:string
}

export interface GalleryType{
    id:number,
    img:string
}

