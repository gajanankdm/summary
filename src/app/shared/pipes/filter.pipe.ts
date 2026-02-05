import { Pipe, PipeTransform } from "@angular/core";
import { Icricketer } from "../models/student";

@Pipe({
    name:'filter'
})
export class filterpipe implements PipeTransform{
    transform(plyrArr:Icricketer[],searchValue:string ):Icricketer[] {
       return plyrArr.filter(p=>{
        return p.country.toLocaleLowerCase().includes(searchValue)||p.name.toLocaleLowerCase().includes(searchValue)
       })
    }

}