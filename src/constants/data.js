import { Dimensions } from "react-native";
const { height, width } = Dimensions.get("window")
const orderstatus = [
    {
        title: 'Pending Order',
        count: '100',
        value: 70,
        bgc: {
            backgroundColor: '#9ad9b7',
            borderColor: '#23AD62'
        },
        Nav: "PendingOrder",
    },
    {
        title: 'Accepted Order',
        count: '25',
        value: 50,
        bgc: {
            backgroundColor: '#dbcaff',
            borderColor: '#B08BFE'
        },
        Nav: "ActiveOrder",
    },
    {
        title: 'Complete Order',
        count: '15',
        value: 50,
        bgc: {
            backgroundColor: '#cce49a',
            borderColor: '#B08BFE',
            borderColor: '#91C522'
        },
        Nav: "CompleteOrder",

    },
    {
        title: 'All Order',
        count: '20',
        value: 80,
        bgc: {
            backgroundColor: '#f9c2fb',
            borderColor: '#F37AF5'
        },
        Nav: "AllOrder",
    },
]
const activeorder = [
    {
        orderid: "Order #405-9869123-4356789",
        title: 'COUGRE',
        detail: ' Dee Fit PVC Dumbbell...',
        price: ' ₹1200',
        time: '28 Aug 2023 :  03:32 PM',
        amount: "₹1150",
        margin: '₹50',
        total: '₹1200',
        address: "Near Shiv Mandir, Prem Nagar, VBU sindhur, Hazaribagh Jharkhand (825301)",
        text: 'On The Way',
        Nav: 'OtpView'
    },
    {
        orderid: "Order #405-9869123-4356789",
        title: 'COUGRE',
        detail: ' Dee Fit PVC Dumbbell...',
        price: ' ₹1200',
        time: '28 Aug 2023 :  03:32 PM',
        amount: "₹1150",
        margin: '₹50',
        total: '₹1200',
        address: "Near Shiv Mandir, Prem Nagar, VBU sindhur, Hazaribagh Jharkhand (825301)",
        text: 'Working',
    },
    {
        orderid: "Order #405-9869123-4356789",
        title: 'COUGRE',
        detail: ' Dee Fit PVC Dumbbell...',
        price: ' ₹1200',
        time: '28 Aug 2023 :  03:32 PM',
        amount: "₹1150",
        margin: '₹50',
        total: '₹1200',
        address: "Near Shiv Mandir, Prem Nagar, VBU sindhur, Hazaribagh Jharkhand (825301)",
        text: 'On The Way',
    },
]
const pendingorder = [
    {
        orderid: "Order #405-9869123-4356789",
        title: 'COUGRE',
        detail: ' Dee Fit PVC Dumbbell...',
        price: ' ₹1200',
        time: '28 Aug 2023 :  03:32 PM',
        amount: "₹1150",
        margin: '₹50',
        total: '₹1200',
        address: "Near Shiv Mandir, Prem Nagar, VBU sindhur, Hazaribagh Jharkhand (825301)",
        text: 'Accept Order',
        // Nav: 'OtpView'
    },
    {
        orderid: "Order #405-9869123-4356789",
        title: 'COUGRE',
        detail: ' Dee Fit PVC Dumbbell...',
        price: ' ₹1200',
        time: '28 Aug 2023 :  03:32 PM',
        amount: "₹1150",
        margin: '₹50',
        total: '₹1200',
        address: "Near Shiv Mandir, Prem Nagar, VBU sindhur, Hazaribagh Jharkhand (825301)",
        text: 'Accept Order',
    },
    {
        orderid: "Order #405-9869123-4356789",
        title: 'COUGRE',
        detail: ' Dee Fit PVC Dumbbell...',
        price: ' ₹1200',
        time: '28 Aug 2023 :  03:32 PM',
        amount: "₹1150",
        margin: '₹50',
        total: '₹1200',
        address: "Near Shiv Mandir, Prem Nagar, VBU sindhur, Hazaribagh Jharkhand (825301)",
        text: 'Accept Order',
    },
]
const completeorder = [
    {
        orderid: "Order #405-9869123-4356789",
        title: 'COUGRE',
        detail: ' Dee Fit PVC Dumbbell...',
        price: ' ₹1200',
        time: '28 Aug 2023 :  03:32 PM',
        amount: "₹1150",
        margin: '₹50',
        total: '₹1200',
        address: "Near Shiv Mandir, Prem Nagar, VBU sindhur, Hazaribagh Jharkhand (825301)",
        text: 'Accept Order',
        // Nav: 'OtpView'
    },
    {
        orderid: "Order #405-9869123-4356789",
        title: 'COUGRE',
        detail: ' Dee Fit PVC Dumbbell...',
        price: ' ₹1200',
        time: '28 Aug 2023 :  03:32 PM',
        amount: "₹1150",
        margin: '₹50',
        total: '₹1200',
        address: "Near Shiv Mandir, Prem Nagar, VBU sindhur, Hazaribagh Jharkhand (825301)",
        text: 'Accept Order',
    },
    {
        orderid: "Order #405-9869123-4356789",
        title: 'COUGRE',
        detail: ' Dee Fit PVC Dumbbell...',
        price: ' ₹1200',
        time: '28 Aug 2023 :  03:32 PM',
        amount: "₹1150",
        margin: '₹50',
        total: '₹1200',
        address: "Near Shiv Mandir, Prem Nagar, VBU sindhur, Hazaribagh Jharkhand (825301)",
        text: 'Accept Order',
    },
]
const allorder = [
    {
        orderid: "Order #405-9869123-4356789",
        title: 'COUGRE',
        detail: ' Dee Fit PVC Dumbbell...',
        price: ' ₹1200',
        time: '28 Aug 2023 :  03:32 PM',
        amount: "₹1150",
        margin: '₹50',
        total: '₹1200',
        address: "Near Shiv Mandir, Prem Nagar, VBU sindhur, Hazaribagh Jharkhand (825301)",
        text: 'Accept Order',
        boxstyle: {
            height: height * 0.415,
        }
        // Nav: 'OtpView'
    },


]
export default {
    orderstatus,
    activeorder,
    pendingorder,
    completeorder,
    allorder

}