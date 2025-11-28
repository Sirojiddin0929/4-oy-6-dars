import { ArgumentMetadata,PipeTransform } from "@nestjs/common";


export class UpperCasePipe implements PipeTransform{
    transform(value: string) {
        return value.toUpperCase()
    }
}