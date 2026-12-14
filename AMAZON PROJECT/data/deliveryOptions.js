export const deliveryOptions = [
    {
        deliveryOptionId: '1',
        timeInDays: 7,
        priceCents: 0
    },

    {
        deliveryOptionId: '2',
        timeInDays: 3,
        priceCents: 199
    },

    {
        deliveryOptionId: '3',
        timeInDays: 1,
        priceCents: 499
    }
]

export function getDeliveryOption(item){
    const deliveryOption = 
    deliveryOptions.find(option =>
        option.deliveryOptionId === item.deliveryOptionId
    );

    return deliveryOption || deliveryOptions[1];
}

export default deliveryOptions;
