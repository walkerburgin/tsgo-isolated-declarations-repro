export const foo = (one: string = "DEFAULT", two: string): string => {
    return one + " " + two;
};

export const bar = (one: string | undefined = "DEFAULT", two: string): string => {
    return one + " " + two;
};

export function baz(one: string = "DEFAULT", two: string): string {
    return one + two;
}