// getTextDiffFromDocument...
// defines a function that is used to retrieve the diff between two values
export const getTextDiffFromDocument = (
  originalFields = [],
  currentFields = [],
) => {
  return currentFields.reduce((acc, element) => {
    const originalField = originalFields.find(
      (original) => original.name === element.name,
    );

    if (!originalField) return acc;
    if (originalField.value === element.value) return acc;

    acc.push({
      name: element.name,
      type: element.type,
      oldValue: originalField.value || "BLANK",
      newValue: element.value || "BLANK",
    });

    return acc;
  }, []);
};
