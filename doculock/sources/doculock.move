module doculock::doculock;

use std::string::String;
//use std::option::Option;
use sui::clock::Clock;
use sui::event;
//use sui::object::UID;
//use sui::tx_context::TxContext;


public struct DocumentRecord has key, store {
    id: UID,
    owner: address,
    hash: vector<u8>,
    fileName: String,
    walrus_blob_id: Option<String>,
    created_at_ms: u64,
}

public struct DocumentCreated has copy, drop {
    owner: address,
    created_at_ms: u64,
}

public fun create_document(
    hash: vector<u8>,
    fileName: String,
    walrus_blob_id: Option<String>,
    clock: &Clock,
    ctx: &mut TxContext,
): DocumentRecord { 
    let sender = tx_context::sender(ctx);
    let ts = sui::clock::timestamp_ms(clock);
    
    let doc = DocumentRecord {
        id: object::new(ctx),
        owner: sender,
        hash,
        fileName,
        walrus_blob_id,
        created_at_ms: ts,
    };

    event::emit(DocumentCreated{
        owner: sender,
        created_at_ms: ts,
    });
    doc
}

// Accessor functions (thêm vào cuối module)
public fun owner(doc: &DocumentRecord): address { doc.owner }
public fun hash(doc: &DocumentRecord): vector<u8> { doc.hash }
public fun file_name(doc: &DocumentRecord): &String { &doc.fileName }
public fun walrus_blob_id(doc: &DocumentRecord): &Option<String> { &doc.walrus_blob_id }
public fun created_at_ms(doc: &DocumentRecord): u64 { doc.created_at_ms }