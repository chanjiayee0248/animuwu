export function paramToDisplayValue<T extends Record<string, string | number | null>>(
    currentParamValue: T[keyof T], // Takes a value of the object
    displayValueToParamObject: T // Takes the object itself
): keyof T { // Returns the key of the value of the object
    const entry = Object.entries(displayValueToParamObject).find(
        ([, paramValue]) => paramValue === currentParamValue
    );

    return (entry ? entry[0] : Object.keys(displayValueToParamObject)[0]) as keyof T;
}
