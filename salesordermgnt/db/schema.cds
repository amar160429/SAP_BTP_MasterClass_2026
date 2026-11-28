namespace cap.salesorder;

using {cuid, managed } from '@sap/cds/common';

entity SalesOrderStaging : cuid, managed {
    customerReference : String(50);
    salesOrderType : String(10);
    salesOrg : String(15);
    distributionChannel: String(10);
    division: String(10);
    soldToparty: String(10);
    shipToParty: String(10);
    material: String(40);
    orderQty: Decimal(13, 3);
    dic: String(10);
    adviceCode: String(10);
    fundCode: String(10);
    projectCode: String(20);
    // Processing Status Fields
    status: String(20) default 'Pending'; //'Pending' | 'Success' | 'Failed'
    createdSalesOrder: String(10); //SAP S/4 HANA Sales Order ID
    statusMessage: LargeString; //Success text or exact S/4 error message
    processedAt: Timestamp;
}