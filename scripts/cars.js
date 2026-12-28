
/*object template in order of database appearance

const catalog = {
    makes: [
        {
            name: "",                // brand, e.g. "Abarth"
            slug: "",
            kinds: [],               // e.g. ["car", "motorcycle"]
            aliases: [],
            models: [
                {
                    name: "",                // e.g. "500"
                    slug: "",
                    kind: "",                // car, motorcycle, moped, truck, van or
                                                bus
                    body_type: null,         // string or null
                    popularity_decile: null, // 1-10 or null
                    aliases: [],
                    forms: [],
                    has_image: false
                }
            ]
        }
    ],
    count: 0,
    model_count: 0,
    dataset_version: "",
    attribution: {}
};
*/

const response = await fetch("scripts/catalog.json");
if (!response.ok) {
    throw new Error("HTTP Error " + response.status);
}

const catalog = await response.json();

// ensure this line is "export const CARS"
export const CARS = catalog.makes.flatMap(make =>
    make.models
        .filter(model => model.kind === "car" &&        
                model.popularity_decile !== null &&
                model.popularity_decile <= 4)
        .map(model => ({ ...model, brand: make.name }))
);
