async function map() {
  const res = await fetch(
    "https://api.overpass.ch/v1/ovp_tBbRilxY95ynlzMfUiCXYxs4lBKhbXwS/interpreter",
    {
      method: "POST",
      body: new URLSearchParams({
        data: '[out:json];node["amenity"="cafe"](47.36,8.53,47.38,8.55);out;',
      }),
    },
  );
  if (!res.ok) throw new Error(await res.text());
  const { elements } = await res.json();
  console.log(elements);
}

map();