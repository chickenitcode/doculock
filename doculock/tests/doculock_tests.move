#[test_only]
module doculock::doculock_tests;

use std::string;
use std::option;
use sui::clock;
use sui::test_scenario::{Self as ts, Scenario};
use sui::test_utils::assert_eq;
use doculock::doculock::{Self, DocumentRecord};

// ================================
// Helpers
// ================================

const OWNER: address = @0xCAFE;
const OTHER: address = @0xBEEF;

fun setup_clock(scenario: &mut Scenario): clock::Clock {
    let ctx = ts::ctx(scenario);
    let mut clk = clock::create_for_testing(ctx);
    clock::set_for_testing(&mut clk, 1_700_000_000_000); // timestamp giả
    clk
}

// ================================
// Test 1: Tạo document thành công
// ================================
#[test]
fun test_create_document_success() {
    let mut scenario = ts::begin(OWNER);

    let clk = setup_clock(&mut scenario);

    // --- Bước 1: OWNER gọi create_document ---
    ts::next_tx(&mut scenario, OWNER);
    {
        let ctx = ts::ctx(&mut scenario);
        doculock::create_document(
            b"abc123hashvalue",                          // hash
            string::utf8(b"report.pdf"),                 // fileName
            option::some(string::utf8(b"walrus-blob-1")), // walrus_blob_id
            &clk,
            ctx,
        );
    };

    // --- Bước 2: Kiểm tra OWNER nhận được object ---
    ts::next_tx(&mut scenario, OWNER);
    {
        // Object phải tồn tại trong inventory của OWNER
        assert!(ts::has_most_recent_for_sender<DocumentRecord>(&scenario), 0);

        let doc = ts::take_from_sender<DocumentRecord>(&scenario);

        // Kiểm tra từng field
        assert_eq(doculock::owner(&doc), OWNER);
        assert_eq(doculock::hash(&doc), b"abc123hashvalue");
        assert_eq(doculock::created_at_ms(&doc), 1_700_000_000_000);

        ts::return_to_sender(&scenario, doc);
    };

    clock::destroy_for_testing(clk);
    ts::end(scenario);
}

// ================================
// Test 2: Tạo document không có walrus_blob_id
// ================================
#[test]
fun test_create_document_without_walrus() {
    let mut scenario = ts::begin(OWNER);
    let clk = setup_clock(&mut scenario);

    ts::next_tx(&mut scenario, OWNER);
    {
        let ctx = ts::ctx(&mut scenario);
        doculock::create_document(
            b"hashonly",
            string::utf8(b"file.txt"),
            option::none(),   // Không có blob_id
            &clk,
            ctx,
        );
    };

    ts::next_tx(&mut scenario, OWNER);
    {
        let doc = ts::take_from_sender<DocumentRecord>(&scenario);
        assert!(option::is_none(doculock::walrus_blob_id(&doc)), 0);
        ts::return_to_sender(&scenario, doc);
    };

    clock::destroy_for_testing(clk);
    ts::end(scenario);
}

// ================================
// Test 3: Object KHÔNG nằm trong tay người khác
// ================================
#[test]
fun test_document_not_owned_by_other() {
    let mut scenario = ts::begin(OWNER);
    let clk = setup_clock(&mut scenario);

    ts::next_tx(&mut scenario, OWNER);
    {
        let ctx = ts::ctx(&mut scenario);
        doculock::create_document(
            b"securehash",
            string::utf8(b"secret.pdf"),
            option::none(),
            &clk,
            ctx,
        );
    };

    // OTHER không có object này
    ts::next_tx(&mut scenario, OTHER);
    {
        assert!(
            !ts::has_most_recent_for_address<DocumentRecord>(OTHER),
            0
        );
    };

    clock::destroy_for_testing(clk);
    ts::end(scenario);
}

// ================================
// Test 4: Nhiều document từ cùng 1 owner
// ================================
#[test]
fun test_multiple_documents_same_owner() {
    let mut scenario = ts::begin(OWNER);
    let clk = setup_clock(&mut scenario);

    // Tạo document #1
    ts::next_tx(&mut scenario, OWNER);
    {
        let ctx = ts::ctx(&mut scenario);
        doculock::create_document(
            b"hash1", string::utf8(b"doc1.pdf"),
            option::none(), &clk, ctx,
        );
    };

    // Tạo document #2
    ts::next_tx(&mut scenario, OWNER);
    {
        let ctx = ts::ctx(&mut scenario);
        doculock::create_document(
            b"hash2", string::utf8(b"doc2.pdf"),
            option::none(), &clk, ctx,
        );
    };

    // Kiểm tra có ít nhất 1 object
    ts::next_tx(&mut scenario, OWNER);
    {
        assert!(ts::has_most_recent_for_sender<DocumentRecord>(&scenario), 0);
    };

    clock::destroy_for_testing(clk);
    ts::end(scenario);
}