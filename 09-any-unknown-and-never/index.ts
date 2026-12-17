let anything: any = 'hi';

function show(value: unknown) {
  if (typeof value === 'string') {
    console.log(value.toUpperCase());
  }
}

show(anything);