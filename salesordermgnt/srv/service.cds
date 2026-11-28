using { cap.salesorder as db } from '../db/schema';

service SalesOrderService @(path: '/odata/v4/salesordersrv'){
    entity StagingRecords as projection on db.SalesOrderStaging;
}

