export interface IRegisterUser{
    email: string
    password : string
    userRole : Tuser
}
export type Tuser = 'admin' |'buyer'|'superAdmin'